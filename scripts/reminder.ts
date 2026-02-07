import * as nodemailer from "nodemailer";
import * as fs from "fs";
import * as path from "path";
import * as dotenv from "dotenv";

dotenv.config({ path: path.join(__dirname, "..", ".env") });

const PROGRESS_FILE = path.join(__dirname, "..", "data", "progress.json");

interface DailyLog {
  chaptersStudied: number[];
  exercisesSolved: number;
  correctAnswers: number;
  studyMinutes: number;
}

interface UserProgress {
  dailyLog: { [dateStr: string]: DailyLog };
}

function getYesterday(): string {
  const d = new Date();
  d.setDate(d.getDate() - 1);
  return d.toISOString().split("T")[0];
}

function getConsecutiveSkipDays(progress: UserProgress): number {
  const today = new Date();
  let skipDays = 0;

  for (let i = 1; i <= 30; i++) {
    const d = new Date(today);
    d.setDate(d.getDate() - i);
    const dateStr = d.toISOString().split("T")[0];

    if (!progress.dailyLog[dateStr]) {
      skipDays++;
    } else {
      break;
    }
  }

  return skipDays;
}

function getRandomMessage(skipDays: number): { subject: string; body: string } {
  if (skipDays <= 1) {
    const messages = [
      "昨日Javaの勉強してないじゃん！Gold取る気あるの？今日はちゃんとやろう！",
      "1日サボると取り戻すのに3日かかるよ？今すぐ勉強しよう！",
      "連続学習ストリークが途切れたよ... 今日から再スタート！",
      "Javaは毎日触らないと身につかないよ！15分でいいから今日はやろう！",
    ];
    return {
      subject: "⚠️ Javaの勉強サボってるよ！！",
      body: messages[Math.floor(Math.random() * messages.length)],
    };
  } else if (skipDays <= 3) {
    const messages = [
      `もう${skipDays}日もサボってるよ！！このままだとGold試験に間に合わないよ！`,
      `${skipDays}日連続サボり... 今すぐアプリを開いて1章でも読もう！`,
      `${skipDays}日もJavaに触れてない！忘れる前に復習しよう！`,
    ];
    return {
      subject: `🔥 ${skipDays}日連続サボり！今すぐ勉強しよう！`,
      body: messages[Math.floor(Math.random() * messages.length)],
    };
  } else {
    const messages = [
      `${skipDays}日連続サボり...本気でやる気ある？目標を見直そう。毎日15分でいいから続けることが大事だよ。`,
      `${skipDays}日も勉強してないよ...。Java Goldの目標、諦めたの？まだ間に合うから今日から再開しよう！`,
      `${skipDays}日間のブランク。もう一度カリキュラムを見直して、簡単な章から再スタートしよう。`,
    ];
    return {
      subject: `🚨 ${skipDays}日連続サボり...本気で心配してます`,
      body: messages[Math.floor(Math.random() * messages.length)],
    };
  }
}

async function main() {
  // Load progress
  let progress: UserProgress;
  try {
    const data = fs.readFileSync(PROGRESS_FILE, "utf-8");
    progress = JSON.parse(data);
  } catch {
    console.log("progress.json が見つかりません。サボり判定: 勉強記録なし");
    progress = { dailyLog: {} };
  }

  // Check yesterday
  const yesterday = getYesterday();
  if (progress.dailyLog[yesterday]) {
    console.log(`${yesterday} は学習済みです。メール送信不要。`);
    return;
  }

  const skipDays = getConsecutiveSkipDays(progress);
  console.log(`${skipDays}日連続サボり検知。メールを送信します。`);

  const { subject, body } = getRandomMessage(skipDays);

  // Send email
  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: process.env.GMAIL_ADDRESS,
      pass: process.env.GMAIL_APP_PASSWORD,
    },
  });

  const mailOptions = {
    from: process.env.GMAIL_ADDRESS,
    to: process.env.RECIPIENT_EMAIL,
    subject,
    html: `
      <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #dc2626;">Java学習リマインダー</h2>
        <p style="font-size: 16px; line-height: 1.6;">${body}</p>
        <hr style="border: none; border-top: 1px solid #e5e5e5; margin: 20px 0;" />
        <p style="font-size: 14px; color: #666;">
          📊 サボり日数: <strong>${skipDays}日</strong><br/>
          🔗 <a href="http://localhost:3000">学習アプリを開く</a>
        </p>
        <p style="font-size: 12px; color: #999;">
          このメールはJava学習アプリのサボり検知機能により自動送信されています。
        </p>
      </div>
    `,
  };

  try {
    const info = await transporter.sendMail(mailOptions);
    console.log("メール送信成功:", info.messageId);
  } catch (error) {
    console.error("メール送信失敗:", error);
    process.exit(1);
  }
}

main();
