#!/usr/bin/env python3
"""
AIツールナビ — 日次記事自動生成スクリプト

OpenAI API を使って日本語のアフィリエイト記事を自動生成し、
src/data/articles.ts に追記する。
"""

import json
import logging
import os
import re
import sys
from datetime import datetime, timezone, timedelta
from pathlib import Path
from textwrap import dedent

# ---------------------------------------------------------------------------
# Logging
# ---------------------------------------------------------------------------
logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s [%(levelname)s] %(message)s",
    datefmt="%Y-%m-%d %H:%M:%S",
)
logger = logging.getLogger(__name__)

# ---------------------------------------------------------------------------
# Paths
# ---------------------------------------------------------------------------
ROOT_DIR = Path(__file__).resolve().parent.parent
TOOLS_DATA = ROOT_DIR / "bot" / "tools_data.json"
ARTICLES_TS = ROOT_DIR / "src" / "data" / "articles.ts"

# ---------------------------------------------------------------------------
# JST timezone
# ---------------------------------------------------------------------------
JST = timezone(timedelta(hours=9))

# ---------------------------------------------------------------------------
# Article templates
# ---------------------------------------------------------------------------
TEMPLATES = [
    {
        "id": "comparison",
        "title_fmt": "{tool1} vs {tool2} 徹底比較【{year}年版】",
        "prompt": dedent("""\
            あなたはAIツールに精通した日本語テックライターです。
            以下の2つのAIツールを徹底比較する記事を書いてください。

            ツール1: {tool1_json}
            ツール2: {tool2_json}

            ## 記事の要件
            - タイトル: 「{tool1} vs {tool2} 徹底比較【{year}年版】」
            - 2000〜3000文字の日本語HTML
            - 比較表（<table>タグ）を必ず含める
            - 各ツールのメリット・デメリットを公平に記述
            - 「こんな人におすすめ」セクションを設ける
            - 以下のアフィリエイトリンクを自然に挿入:
              {tool1}: {tool1_url}
              {tool2}: {tool2_url}
            - CTAボタン: <a href="URL" class="cta-button">ツール名を無料で試す →</a>
            - HTML本文のみ出力（<html><body>タグ不要）
        """),
        "needs_two_tools": True,
    },
    {
        "id": "guide",
        "title_fmt": "【{year}年版】{tool}の始め方ガイド｜登録から活用法まで",
        "prompt": dedent("""\
            あなたはAIツールに精通した日本語テックライターです。
            以下のAIツールの初心者向けガイド記事を書いてください。

            ツール情報: {tool_json}

            ## 記事の要件
            - タイトル: 「【{year}年版】{tool}の始め方ガイド｜登録から活用法まで」
            - 2000〜3000文字の日本語HTML
            - セクション: 概要 → 料金プラン → 登録方法 → 基本の使い方 → 活用テクニック → まとめ
            - 具体的な手順をステップバイステップで解説
            - 以下のアフィリエイトリンクを自然に挿入: {tool_url}
            - CTAボタン: <a href="{tool_url}" class="cta-button">{tool}を無料で試す →</a>
            - HTML本文のみ出力（<html><body>タグ不要）
        """),
        "needs_two_tools": False,
    },
    {
        "id": "review",
        "title_fmt": "{tool}を使ってみた！正直レビュー【{year}年最新】",
        "prompt": dedent("""\
            あなたはAIツールに精通した日本語テックライターです。
            以下のAIツールの正直レビュー記事を書いてください。

            ツール情報: {tool_json}

            ## 記事の要件
            - タイトル: 「{tool}を使ってみた！正直レビュー【{year}年最新】」
            - 2000〜3000文字の日本語HTML
            - セクション: 第一印象 → 良かった点 → 気になった点 → 料金の妥当性 → 他ツールとの違い → 総合評価
            - 実体験風の臨場感ある文体
            - 星評価を含める（例: ★★★★☆ 4.5/5）
            - 以下のアフィリエイトリンクを自然に挿入: {tool_url}
            - CTAボタン: <a href="{tool_url}" class="cta-button">{tool}を試してみる →</a>
            - HTML本文のみ出力（<html><body>タグ不要）
        """),
        "needs_two_tools": False,
    },
]


# ---------------------------------------------------------------------------
# Helpers
# ---------------------------------------------------------------------------
def load_tools() -> list[dict]:
    """bot/tools_data.json からツールデータを読み込む"""
    if not TOOLS_DATA.exists():
        logger.error("tools_data.json が見つかりません: %s", TOOLS_DATA)
        sys.exit(1)
    with open(TOOLS_DATA, encoding="utf-8") as f:
        data = json.load(f)
    logger.info("%d 個のツールを読み込みました", len(data))
    return data


def pick_template_and_tools(tools: list[dict], today: datetime) -> dict:
    """日付ベースでテンプレートとツールをローテーション選択"""
    day_of_year = today.timetuple().tm_yday
    tpl = TEMPLATES[day_of_year % len(TEMPLATES)]
    n = len(tools)

    if tpl["needs_two_tools"]:
        idx1 = day_of_year % n
        idx2 = (day_of_year + 1) % n
        if idx2 == idx1:
            idx2 = (idx1 + 2) % n
        return {"template": tpl, "tool1": tools[idx1], "tool2": tools[idx2]}
    else:
        idx = day_of_year % n
        return {"template": tpl, "tool": tools[idx]}


def build_prompt(selection: dict, year: int) -> str:
    """選択結果からプロンプト文字列を生成"""
    tpl = selection["template"]
    if tpl["needs_two_tools"]:
        t1, t2 = selection["tool1"], selection["tool2"]
        return tpl["prompt"].format(
            tool1=t1["name"],
            tool2=t2["name"],
            tool1_json=json.dumps(t1, ensure_ascii=False),
            tool2_json=json.dumps(t2, ensure_ascii=False),
            tool1_url=t1["url"],
            tool2_url=t2["url"],
            year=year,
        )
    else:
        t = selection["tool"]
        return tpl["prompt"].format(
            tool=t["name"],
            tool_json=json.dumps(t, ensure_ascii=False),
            tool_url=t["url"],
            year=year,
        )


def build_title(selection: dict, year: int) -> str:
    tpl = selection["template"]
    if tpl["needs_two_tools"]:
        return tpl["title_fmt"].format(
            tool1=selection["tool1"]["name"],
            tool2=selection["tool2"]["name"],
            year=year,
        )
    else:
        return tpl["title_fmt"].format(tool=selection["tool"]["name"], year=year)


def build_slug(selection: dict, today: datetime) -> str:
    """日付ベースのスラッグを生成（重複防止）"""
    date_str = today.strftime("%Y-%m-%d")
    tpl_id = selection["template"]["id"]
    if selection["template"]["needs_two_tools"]:
        name = f'{selection["tool1"]["name"]}-vs-{selection["tool2"]["name"]}'
    else:
        name = selection["tool"]["name"]
    # ASCII-safe slug
    slug = re.sub(r"[^a-zA-Z0-9]+", "-", name).strip("-").lower()
    return f"{date_str}-{tpl_id}-{slug}"


def call_openai(prompt: str) -> str:
    """OpenAI API を呼び出して記事HTMLを取得"""
    api_key = os.environ.get("OPENAI_API_KEY")
    if not api_key:
        logger.warning("OPENAI_API_KEY が設定されていません — 記事生成をスキップします")
        return ""

    try:
        from openai import OpenAI
    except ImportError:
        logger.error("openai パッケージがインストールされていません: pip install openai")
        sys.exit(1)

    client = OpenAI(api_key=api_key)
    logger.info("OpenAI API を呼び出し中 (model=gpt-4o-mini) ...")

    response = client.chat.completions.create(
        model="gpt-4o-mini",
        messages=[
            {
                "role": "system",
                "content": (
                    "あなたは日本語のAIツール専門ライターです。"
                    "SEOに最適化された読みやすいHTML記事を出力してください。"
                    "HTMLタグのみ返し、マークダウンやコードブロックは使わないでください。"
                ),
            },
            {"role": "user", "content": prompt},
        ],
        temperature=0.7,
        max_tokens=4096,
    )

    content = response.choices[0].message.content or ""
    # Strip markdown code fences if present
    content = re.sub(r"^```html?\s*\n?", "", content)
    content = re.sub(r"\n?```\s*$", "", content)
    logger.info("記事生成完了 (%d 文字)", len(content))
    return content.strip()


def build_related_tools(selection: dict) -> list[str]:
    """関連ツールのスラッグ一覧を返す"""
    if selection["template"]["needs_two_tools"]:
        return [
            re.sub(r"[^a-zA-Z0-9]+", "-", selection["tool1"]["name"]).strip("-").lower(),
            re.sub(r"[^a-zA-Z0-9]+", "-", selection["tool2"]["name"]).strip("-").lower(),
        ]
    else:
        return [
            re.sub(r"[^a-zA-Z0-9]+", "-", selection["tool"]["name"]).strip("-").lower(),
        ]


def build_category(selection: dict) -> str:
    tpl_id = selection["template"]["id"]
    return {"comparison": "比較", "guide": "ガイド", "review": "レビュー"}[tpl_id]


def escape_ts_string(s: str) -> str:
    """TypeScript テンプレートリテラル内の特殊文字をエスケープ"""
    return s.replace("\\", "\\\\").replace("`", "\\`").replace("${", "\\${")


def write_articles_ts(article: dict) -> None:
    """src/data/articles.ts に記事を追記（既存記事は保持）"""
    ARTICLES_TS.parent.mkdir(parents=True, exist_ok=True)

    existing_articles: list[dict] = []
    if ARTICLES_TS.exists():
        raw = ARTICLES_TS.read_text(encoding="utf-8")
        # 既存のスラッグを抽出して重複チェック
        existing_slugs = re.findall(r'slug:\s*"([^"]+)"', raw)
        if article["slug"] in existing_slugs:
            logger.info("記事 '%s' は既に存在します。スキップします。", article["slug"])
            return
        # 既存記事オブジェクトを保持
        match = re.search(
            r"export const articles: Article\[\] = \[(.*)\];",
            raw,
            re.DOTALL,
        )
        if match:
            # 既存テキストをそのまま保持
            existing_block = match.group(1).strip()
        else:
            existing_block = ""
    else:
        existing_block = ""

    # 新しい記事エントリ
    new_entry = dedent("""\
      {{
        slug: "{slug}",
        title: "{title}",
        date: "{date}",
        excerpt: "{excerpt}",
        content: `{content}`,
        category: "{category}",
        relatedTools: [{related}],
      }}""").format(
        slug=article["slug"],
        title=article["title"].replace('"', '\\"'),
        date=article["date"],
        excerpt=article["excerpt"].replace('"', '\\"'),
        content=escape_ts_string(article["content"]),
        category=article["category"],
        related=", ".join(f'"{r}"' for r in article["relatedTools"]),
    )

    if existing_block:
        all_entries = f"{existing_block},\n  {new_entry}"
    else:
        all_entries = f"  {new_entry}"

    ts_content = dedent("""\
        export type Article = {{
          slug: string;
          title: string;
          date: string;
          excerpt: string;
          content: string;
          category: string;
          relatedTools: string[];
        }};

        export const articles: Article[] = [
        {entries}
        ];

        export function getArticleBySlug(slug: string): Article | undefined {{
          return articles.find((a) => a.slug === slug);
        }}

        export function getLatestArticles(count: number = 10): Article[] {{
          return [...articles]
            .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
            .slice(0, count);
        }}
    """).format(entries=all_entries)

    ARTICLES_TS.write_text(ts_content, encoding="utf-8")
    logger.info("articles.ts を更新しました: %s", ARTICLES_TS)


def generate_excerpt(content: str) -> str:
    """HTML から最初の段落テキストを抽出して要約に使う"""
    text = re.sub(r"<[^>]+>", "", content)
    text = re.sub(r"\s+", " ", text).strip()
    return text[:120] + "…" if len(text) > 120 else text


# ---------------------------------------------------------------------------
# Main
# ---------------------------------------------------------------------------
def main() -> None:
    logger.info("=== AIツールナビ 記事自動生成 ===")

    today = datetime.now(JST)
    year = today.year
    logger.info("日付: %s", today.strftime("%Y-%m-%d"))

    tools = load_tools()
    selection = pick_template_and_tools(tools, today)

    title = build_title(selection, year)
    slug = build_slug(selection, today)
    logger.info("テンプレート: %s", selection["template"]["id"])
    logger.info("タイトル: %s", title)
    logger.info("スラッグ: %s", slug)

    # 重複チェック（API呼び出し前）
    if ARTICLES_TS.exists():
        existing = ARTICLES_TS.read_text(encoding="utf-8")
        if f'slug: "{slug}"' in existing:
            logger.info("この記事は既に生成済みです。終了します。")
            return

    prompt = build_prompt(selection, year)
    content = call_openai(prompt)

    if not content:
        logger.info("記事コンテンツが空です — スキップします。")
        return

    excerpt = generate_excerpt(content)

    article = {
        "slug": slug,
        "title": title,
        "date": today.strftime("%Y-%m-%d"),
        "excerpt": excerpt,
        "content": content,
        "category": build_category(selection),
        "relatedTools": build_related_tools(selection),
    }

    write_articles_ts(article)
    logger.info("✅ 記事生成完了!")


if __name__ == "__main__":
    main()
