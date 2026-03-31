#!/usr/bin/env python3
"""
AIツールナビ — X (Twitter) 自動投稿ボット

ツールデータを元にテンプレートベースでツイートを生成し、
定期的に X へ投稿する。
"""

import argparse
import json
import logging
import os
import random
import sys
import time
from datetime import datetime, timezone, timedelta
from pathlib import Path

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
BOT_DIR = Path(__file__).resolve().parent
TOOLS_DATA = BOT_DIR / "tools_data.json"
STATE_FILE = BOT_DIR / "post_state.json"

JST = timezone(timedelta(hours=9))

# ---------------------------------------------------------------------------
# Tweet templates (20+)
# ---------------------------------------------------------------------------
TWEET_TEMPLATES = [
    # --- ツール単体紹介 ---
    (
        "🤖 AIツール選びで迷ってる？\n"
        "{name}なら{tagline}\n"
        "✅ {f1}\n✅ {f2}\n"
        "💰 アフィリエイト報酬: {commission}\n\n"
        "詳しくはこちら👇\n{url}"
    ),
    (
        "💡 今日のおすすめAIツール\n\n"
        "【{name}】\n"
        "{tagline}\n\n"
        "主な機能:\n"
        "・{f1}\n・{f2}\n・{f3}\n\n"
        "👉 {url}"
    ),
    (
        "🔥 {name}がアツい！\n\n"
        "{tagline}\n"
        "報酬: {commission}\n\n"
        "✅ {f1}\n✅ {f2}\n\n"
        "詳細はプロフのリンクから🔗\n{url}"
    ),
    (
        "🚀 AIで仕事を効率化しよう！\n\n"
        "{name}を使えば\n"
        "・{f1}\n・{f2}\n・{f3}\n\n"
        "が簡単に実現できます✨\n\n"
        "{url}"
    ),
    (
        "📢 【AIツール紹介】\n\n"
        "{name}\n"
        "→ {tagline}\n\n"
        "こんな人におすすめ:\n"
        "✅ {f1}が必要な方\n"
        "✅ {f2}を活用したい方\n\n"
        "👇チェック\n{url}"
    ),
    (
        "⚡ {name}を徹底解説！\n\n"
        "「{tagline}」\n\n"
        "特徴:\n"
        "1️⃣ {f1}\n"
        "2️⃣ {f2}\n"
        "3️⃣ {f3}\n\n"
        "詳しくは👇\n{url}"
    ),
    (
        "🎯 副業・ブログにおすすめ！\n\n"
        "{name}のアフィリエイト報酬は{commission}！\n\n"
        "高品質なAIツールを紹介して稼ごう💰\n\n"
        "{url}"
    ),
    (
        "✨ AIツールで変わる働き方\n\n"
        "{name}なら\n"
        "→ {f1}\n→ {f2}\n\n"
        "{tagline}\n\n"
        "無料で試せます👇\n{url}"
    ),
    (
        "🏆 人気AIツールランキング\n\n"
        "今注目の {name}\n\n"
        "💎 {tagline}\n"
        "📊 報酬: {commission}\n\n"
        "詳しくは👇\n{url}"
    ),
    (
        "💻 {name} 使い方ガイド\n\n"
        "① アカウント登録\n"
        "② {f1}を設定\n"
        "③ {f2}を活用\n\n"
        "初心者でも簡単に始められます！\n\n"
        "👉 {url}"
    ),
    # --- 比較系 ---
    (
        "📊 【AIツール比較】\n"
        "{name} vs 他ツール\n"
        "どちらがおすすめ？\n\n"
        "{url} で徹底比較しました！"
    ),
    (
        "🤔 AIライティングツール、どれ選ぶ？\n\n"
        "{name}の強み:\n"
        "✅ {f1}\n✅ {f2}\n✅ {f3}\n\n"
        "比較記事はこちら👇\n{url}"
    ),
    # --- 質問・対話系 ---
    (
        "❓ まだ手動でやってるの？\n\n"
        "{name}を使えば\n"
        "✅ {f1}\n✅ {f2}\n\n"
        "が自動化できます！\n\n"
        "時間を節約しよう⏰\n{url}"
    ),
    (
        "💬 「AIツールって結局どれがいいの？」\n\n"
        "→ {name}がおすすめ！\n\n"
        "{tagline}\n\n"
        "詳細レビューはこちら👇\n{url}"
    ),
    (
        "🙋 {name}に興味ある方！\n\n"
        "メリット:\n"
        "✅ {f1}\n✅ {f2}\n\n"
        "報酬: {commission}\n\n"
        "始め方ガイド👇\n{url}"
    ),
    # --- トレンド・ニュース系 ---
    (
        "📰 【2026年 AIツールトレンド】\n\n"
        "{name}が注目されている理由:\n"
        "・{f1}\n・{f2}\n・{f3}\n\n"
        "👉 {url}"
    ),
    (
        "🌟 AI時代に乗り遅れるな！\n\n"
        "{name}で{tagline}\n\n"
        "今すぐチェック👇\n{url}"
    ),
    (
        "🎉 {name}が期間限定キャンペーン中！\n\n"
        "{tagline}\n"
        "報酬: {commission}\n\n"
        "この機会をお見逃しなく👇\n{url}"
    ),
    # --- 体験談風 ---
    (
        "📝 {name}を1ヶ月使ってみた感想\n\n"
        "良かった点:\n"
        "✅ {f1}\n✅ {f2}\n\n"
        "正直レビューはこちら👇\n{url}"
    ),
    (
        "🔍 {name}の隠れた機能3選\n\n"
        "1. {f1}\n"
        "2. {f2}\n"
        "3. {f3}\n\n"
        "知ってた？🤔\n\n"
        "👉 {url}"
    ),
    # --- CTA強め ---
    (
        "⬇️ 無料で始められるAIツール\n\n"
        "【{name}】\n"
        "{tagline}\n\n"
        "登録はたった3分🕐\n\n"
        "{url}"
    ),
    (
        "💰 AIツールアフィリエイトで稼ぐなら\n\n"
        "{name}: 報酬 {commission}\n\n"
        "高単価案件を厳選紹介中！\n\n"
        "👇 詳しくはこちら\n{url}"
    ),
]


# ---------------------------------------------------------------------------
# Helpers
# ---------------------------------------------------------------------------
def load_tools() -> list[dict]:
    if not TOOLS_DATA.exists():
        logger.error("tools_data.json が見つかりません: %s", TOOLS_DATA)
        sys.exit(1)
    with open(TOOLS_DATA, encoding="utf-8") as f:
        return json.load(f)


def load_state() -> dict:
    if STATE_FILE.exists():
        try:
            with open(STATE_FILE, encoding="utf-8") as f:
                return json.load(f)
        except (json.JSONDecodeError, IOError):
            logger.warning("post_state.json の読み込みに失敗。初期化します。")
    return {"posted": [], "last_post_time": None, "last_tool_index": -1}


def save_state(state: dict) -> None:
    with open(STATE_FILE, "w", encoding="utf-8") as f:
        json.dump(state, f, ensure_ascii=False, indent=2)
    logger.info("投稿状態を保存しました")


def get_x_client():
    """Tweepy クライアントを認証して返す"""
    try:
        import tweepy
    except ImportError:
        logger.error("tweepy がインストールされていません: pip install tweepy")
        sys.exit(1)

    api_key = os.environ.get("X_API_KEY")
    api_secret = os.environ.get("X_API_SECRET")
    access_token = os.environ.get("X_ACCESS_TOKEN")
    access_secret = os.environ.get("X_ACCESS_SECRET")

    if not all([api_key, api_secret, access_token, access_secret]):
        logger.error("X API の認証情報が不足しています。環境変数を確認してください。")
        sys.exit(1)

    client = tweepy.Client(
        consumer_key=api_key,
        consumer_secret=api_secret,
        access_token=access_token,
        access_token_secret=access_secret,
    )
    logger.info("X API 認証成功")
    return client


def build_tweet(tool: dict) -> str:
    """ランダムにテンプレートを選んでツイートを生成"""
    template = random.choice(TWEET_TEMPLATES)
    features = tool.get("features", ["機能1", "機能2", "機能3"])

    tweet = template.format(
        name=tool["name"],
        tagline=tool["tagline"],
        commission=tool["commission"],
        url=tool["url"],
        f1=features[0] if len(features) > 0 else "",
        f2=features[1] if len(features) > 1 else "",
        f3=features[2] if len(features) > 2 else "",
    )

    # X の文字数制限 (280文字) に対応
    if len(tweet) > 280:
        tweet = tweet[:277] + "…"
    return tweet


def pick_next_tool(tools: list[dict], state: dict) -> dict:
    """前回のインデックスの次のツールを選択（ラウンドロビン）"""
    last_idx = state.get("last_tool_index", -1)
    next_idx = (last_idx + 1) % len(tools)
    state["last_tool_index"] = next_idx
    return tools[next_idx]


def post_tweet(client, tweet_text: str) -> bool:
    """ツイートを投稿する"""
    try:
        response = client.create_tweet(text=tweet_text)
        tweet_id = response.data["id"]
        logger.info("✅ ツイート投稿成功 (ID: %s)", tweet_id)
        return True
    except Exception as e:
        logger.error("❌ ツイート投稿失敗: %s", e)
        return False


def is_duplicate(state: dict, tool_name: str) -> bool:
    """直近の投稿と重複していないかチェック"""
    recent = state.get("posted", [])[-10:]
    return tool_name in [p.get("tool") for p in recent]


def run_once(tools: list[dict], state: dict, dry_run: bool = False) -> None:
    """1回だけ投稿を実行"""
    # 重複しないツールを探す
    attempts = 0
    while attempts < len(tools):
        tool = pick_next_tool(tools, state)
        if not is_duplicate(state, tool["name"]):
            break
        attempts += 1
    else:
        # すべて重複している場合はリセット
        logger.info("全ツール投稿済み。履歴をリセットします。")
        state["posted"] = []
        tool = pick_next_tool(tools, state)

    tweet = build_tweet(tool)
    logger.info("--- ツイート内容 ---")
    logger.info(tweet)
    logger.info("--- (%d 文字) ---", len(tweet))

    if dry_run:
        logger.info("🏃 ドライラン: 実際には投稿しません")
    else:
        client = get_x_client()
        if post_tweet(client, tweet):
            state["posted"].append(
                {
                    "tool": tool["name"],
                    "time": datetime.now(JST).isoformat(),
                    "tweet": tweet[:100],
                }
            )
            state["last_post_time"] = datetime.now(JST).isoformat()

    save_state(state)


def run_loop(tools: list[dict], state: dict, interval_hours: float) -> None:
    """指定間隔で繰り返し投稿"""
    logger.info("🔄 定期投稿モード開始 (間隔: %.1f 時間)", interval_hours)
    interval_sec = interval_hours * 3600

    while True:
        try:
            run_once(tools, state)
            logger.info("次の投稿まで %.1f 時間待機します...", interval_hours)
            time.sleep(interval_sec)
        except KeyboardInterrupt:
            logger.info("⏹️ ボットを停止しました")
            break
        except Exception as e:
            logger.error("エラー発生: %s — 30分後にリトライ", e)
            time.sleep(1800)


# ---------------------------------------------------------------------------
# Main
# ---------------------------------------------------------------------------
def main() -> None:
    parser = argparse.ArgumentParser(
        description="AIツールナビ X (Twitter) 自動投稿ボット"
    )
    parser.add_argument(
        "--once",
        action="store_true",
        help="1回だけ投稿して終了",
    )
    parser.add_argument(
        "--dry-run",
        action="store_true",
        help="ツイートを生成するが実際には投稿しない",
    )
    parser.add_argument(
        "--interval",
        type=float,
        default=None,
        help="投稿間隔（時間）。デフォルトは環境変数 POST_INTERVAL_HOURS または 6",
    )
    args = parser.parse_args()

    logger.info("=== AIツールナビ X Bot ===")

    tools = load_tools()
    state = load_state()

    if args.once or args.dry_run:
        run_once(tools, state, dry_run=args.dry_run)
    else:
        interval = args.interval or float(
            os.environ.get("POST_INTERVAL_HOURS", "6")
        )
        run_loop(tools, state, interval)


if __name__ == "__main__":
    main()
