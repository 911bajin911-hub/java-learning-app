import { Chapter } from "@/types/lesson";

export const chapter12: Chapter = {
  id: 12,
  title: "例外処理",
  phase: 2,
  description: "エラーを適切に処理する",
  sections: [
    {
      id: "12-1",
      title: "例外の基本",
      content: `## 例外の基本

Javaの例外は大きく3種類に分類されます。

### 例外の階層

\`\`\`
Throwable
├── Error（回復不能なエラー）
│   ├── OutOfMemoryError
│   └── StackOverflowError
└── Exception（回復可能な例外）
    ├── RuntimeException（非チェック例外）
    │   ├── NullPointerException
    │   ├── ArrayIndexOutOfBoundsException
    │   ├── ClassCastException
    │   └── IllegalArgumentException
    └── その他（チェック例外）
        ├── IOException
        ├── SQLException
        └── FileNotFoundException
\`\`\`

### チェック例外と非チェック例外

- **チェック例外**: コンパイル時にハンドリングが強制される（try-catch または throws が必要）
- **非チェック例外**: RuntimeException のサブクラス。ハンドリングは任意
- **Error**: 通常キャッチすべきでない`
    },
    {
      id: "12-2",
      title: "try-catch-finally",
      content: `## try-catch-finally

\`\`\`java
try {
    int result = 10 / 0;
} catch (ArithmeticException e) {
    System.out.println("算術エラー: " + e.getMessage());
} finally {
    System.out.println("必ず実行される");
}
\`\`\`

### 複数の catch ブロック

\`\`\`java
try {
    String[] arr = {"1", "abc", null};
    int index = 1;
    int value = Integer.parseInt(arr[index]);
} catch (NumberFormatException e) {
    System.out.println("数値変換エラー");
} catch (ArrayIndexOutOfBoundsException e) {
    System.out.println("配列範囲外");
} catch (NullPointerException e) {
    System.out.println("null参照");
}
\`\`\`

### マルチキャッチ（Java 7+）

\`\`\`java
try {
    // 処理
} catch (NumberFormatException | ArrayIndexOutOfBoundsException e) {
    System.out.println("エラー: " + e.getMessage());
}
\`\`\`

### finally の特性

\`\`\`java
static int getValue() {
    try {
        return 1;
    } finally {
        return 2;  // finally の return が優先される
    }
}
// getValue() は 2 を返す
\`\`\`

> **注意**: finally ブロック内の return は try/catch の return を上書きします。一般に finally 内での return は避けるべきです。`
    },
    {
      id: "12-3",
      title: "throwsとthrow",
      content: `## throws と throw

### throw: 例外を発生させる

\`\`\`java
static void validateAge(int age) {
    if (age < 0) {
        throw new IllegalArgumentException("年齢は0以上でなければなりません: " + age);
    }
    System.out.println("年齢: " + age);
}
\`\`\`

### throws: 例外を呼び出し元に伝搬

チェック例外を投げる可能性があるメソッドには \`throws\` 宣言が必要です。

\`\`\`java
import java.io.*;

static String readFile(String path) throws IOException {
    BufferedReader reader = new BufferedReader(new FileReader(path));
    return reader.readLine();
}

public static void main(String[] args) {
    try {
        String line = readFile("test.txt");
        System.out.println(line);
    } catch (IOException e) {
        System.out.println("ファイル読み取りエラー: " + e.getMessage());
    }
}
\`\`\`

### throw と throws の違い

| | throw | throws |
|---|---|---|
| 使用場所 | メソッド本体 | メソッド宣言 |
| 目的 | 例外を発生させる | 例外を投げる可能性を宣言 |
| 対象 | 例外オブジェクト | 例外クラス名 |`
    },
    {
      id: "12-4",
      title: "カスタム例外",
      content: `## カスタム例外

独自の例外クラスを作成できます。

### チェック例外の作成

\`\`\`java
public class InsufficientFundsException extends Exception {
    private double amount;

    public InsufficientFundsException(double amount) {
        super("残高不足です。不足額: " + amount);
        this.amount = amount;
    }

    public double getAmount() {
        return amount;
    }
}
\`\`\`

### 非チェック例外の作成

\`\`\`java
public class InvalidEmailException extends RuntimeException {
    public InvalidEmailException(String email) {
        super("無効なメールアドレス: " + email);
    }
}
\`\`\`

### 使用例

\`\`\`java
public class BankAccount {
    private double balance;

    public void withdraw(double amount) throws InsufficientFundsException {
        if (amount > balance) {
            throw new InsufficientFundsException(amount - balance);
        }
        balance -= amount;
    }
}
\`\`\``
    },
    {
      id: "12-5",
      title: "try-with-resources",
      content: `## try-with-resources

Java 7 で導入された、リソースの自動クローズ機能です。

### 基本構文

\`\`\`java
// AutoCloseable を実装するリソースを自動的に close
try (BufferedReader reader = new BufferedReader(new FileReader("file.txt"))) {
    String line;
    while ((line = reader.readLine()) != null) {
        System.out.println(line);
    }
} catch (IOException e) {
    System.out.println("エラー: " + e.getMessage());
}
// reader.close() が自動的に呼ばれる
\`\`\`

### 複数リソース

\`\`\`java
try (
    FileInputStream fis = new FileInputStream("input.txt");
    FileOutputStream fos = new FileOutputStream("output.txt")
) {
    int data;
    while ((data = fis.read()) != -1) {
        fos.write(data);
    }
}
// fos.close() → fis.close() の順で閉じられる（宣言の逆順）
\`\`\`

### AutoCloseable インターフェース

\`\`\`java
public class MyResource implements AutoCloseable {
    public void doWork() {
        System.out.println("作業中...");
    }

    @Override
    public void close() {
        System.out.println("リソースを解放しました");
    }
}

try (MyResource res = new MyResource()) {
    res.doWork();
}
// 出力:
// 作業中...
// リソースを解放しました
\`\`\`

> **試験ポイント**: try-with-resources で宣言したリソースは暗黙的に \`final\` です。再代入はできません。`
    }
  ]
};
