import { Chapter } from "@/types/lesson";

export const chapter1: Chapter = {
  id: 1,
  title: "Java入門",
  phase: 1,
  description: "Javaの基本的な仕組みと最初のプログラム",
  sections: [
    {
      id: "1-1",
      title: "Javaとは",
      content: `## Javaとは

Javaは1995年にSun Microsystems（現Oracle）によって開発されたプログラミング言語です。
現在でも世界中で広く使われており、エンタープライズシステム、Androidアプリ、Webアプリケーションなど幅広い分野で活躍しています。

### Javaの主な特徴

- **プラットフォーム非依存**: 「Write Once, Run Anywhere」の理念のもと、一度書いたコードはどのOS上でも動作します
- **オブジェクト指向**: クラスとオブジェクトを中心とした設計思想に基づいています
- **強い型付け**: コンパイル時に型チェックが行われ、型の不一致によるバグを早期に発見できます
- **ガベージコレクション**: メモリ管理を自動的に行い、メモリリークのリスクを軽減します
- **マルチスレッド対応**: 並行処理を言語レベルでサポートしています
- **豊富な標準ライブラリ**: Java標準APIには多数のクラスが含まれており、効率的な開発が可能です

### Javaのバージョン

Javaは定期的にバージョンアップされています。2017年以降、6ヶ月ごとに新バージョンがリリースされる方針になりました。
LTS（Long-Term Support）バージョンとして、Java 8、11、17、21などが広く使われています。

\`\`\`java
// Javaの基本的なプログラム構造
public class MyFirstProgram {
    public static void main(String[] args) {
        System.out.println("Javaの世界へようこそ！");
    }
}
\`\`\`

Oracle Java認定試験では、Javaの基本的な特徴や仕組みについての理解が問われます。
特に「プラットフォーム非依存」がどのように実現されているかは頻出テーマです。`,
    },
    {
      id: "1-2",
      title: "JDK, JRE, JVMの関係",
      content: `## JDK, JRE, JVMの関係

Javaの実行環境を理解するためには、JDK・JRE・JVMの3つの概念を正しく把握することが重要です。
これらは入れ子構造になっており、認定試験でも頻出のトピックです。

### JVM（Java Virtual Machine）

JVM（Java仮想マシン）は、Javaバイトコードを実行するための仮想的なコンピュータです。

- バイトコード（\`.class\`ファイル）を各OS向けのネイティブコードに変換して実行します
- JVMがOS間の差異を吸収することで、プラットフォーム非依存を実現しています
- JIT（Just-In-Time）コンパイラにより、実行時にバイトコードを最適化します
- ガベージコレクション（GC）によるメモリ管理を担当します

### JRE（Java Runtime Environment）

JRE（Java実行環境）は、Javaプログラムを**実行する**ために必要な環境です。

- JVMを含みます
- 標準クラスライブラリ（\`java.lang\`, \`java.util\` など）を含みます
- Javaプログラムを実行するだけならJREがあれば十分です

> **注意**: Java 11以降、JREは単体で配布されなくなりました。JDKにJREの機能が統合されています。

### JDK（Java Development Kit）

JDK（Java開発キット）は、Javaプログラムを**開発する**ために必要なツールセットです。

- JRE（JVM + 標準ライブラリ）を含みます
- コンパイラ（\`javac\`）を含みます
- その他の開発ツール（\`javadoc\`, \`jar\`, \`jdb\` など）を含みます

### 包含関係

\`\`\`
┌─────────────────────────────────┐
│ JDK                             │
│  ┌───────────────────────────┐  │
│  │ JRE                       │  │
│  │  ┌─────────────────────┐  │  │
│  │  │ JVM                 │  │  │
│  │  │  - バイトコード実行  │  │  │
│  │  │  - メモリ管理(GC)   │  │  │
│  │  │  - JITコンパイル     │  │  │
│  │  └─────────────────────┘  │  │
│  │  + 標準クラスライブラリ    │  │
│  └───────────────────────────┘  │
│  + javac (コンパイラ)            │
│  + javadoc, jar, jdb 等         │
└─────────────────────────────────┘
\`\`\`

### 試験で問われるポイント

\`\`\`java
// ソースコード (.java) → コンパイル → バイトコード (.class) → JVMで実行
// この流れを正確に理解しておくことが重要です

// javac コマンドはJDKに含まれる（JREには含まれない）
// java コマンドはJREに含まれる
\`\`\`

| コンポーネント | 役割 | 含むもの |
|:---:|:---:|:---|
| JVM | バイトコード実行 | 実行エンジン、GC |
| JRE | 実行環境 | JVM + 標準ライブラリ |
| JDK | 開発環境 | JRE + 開発ツール（javac等） |`,
    },
    {
      id: "1-3",
      title: "開発環境のセットアップ",
      content: `## 開発環境のセットアップ

Javaの開発を始めるためには、JDKのインストールと環境変数の設定が必要です。
ここでは、開発に必要な環境構築の手順を説明します。

### JDKのインストール

主要なJDKディストリビューションには以下のものがあります。

| ディストリビューション | 提供元 | 特徴 |
|:---|:---|:---|
| Oracle JDK | Oracle | 商用利用にはライセンスが必要（バージョンによる） |
| OpenJDK | Oracle/コミュニティ | オープンソース、無料で利用可能 |
| Amazon Corretto | Amazon | 長期サポート、無料 |
| Eclipse Temurin | Eclipse Adoptium | 旧AdoptOpenJDK、広く使われている |

### 環境変数の設定

JDKをインストールしたら、以下の環境変数を設定します。

\`\`\`bash
# JAVA_HOME の設定（JDKのインストールディレクトリを指定）
# Windows の場合
set JAVA_HOME=C:\\Program Files\\Java\\jdk-21

# macOS / Linux の場合
export JAVA_HOME=/usr/lib/jvm/jdk-21

# PATH に javac, java コマンドのパスを追加
# Windows の場合
set PATH=%JAVA_HOME%\\bin;%PATH%

# macOS / Linux の場合
export PATH=$JAVA_HOME/bin:$PATH
\`\`\`

### インストール確認

\`\`\`bash
# JDKのバージョン確認
java -version
# 出力例: openjdk version "21.0.1" 2023-10-17

# コンパイラのバージョン確認
javac -version
# 出力例: javac 21.0.1
\`\`\`

### IDE（統合開発環境）

実際の開発ではIDEを使うことが一般的です。代表的なJava用IDEは以下の通りです。

- **IntelliJ IDEA**: JetBrains社製。Community Edition は無料。最も人気の高いIDE
- **Eclipse**: オープンソースのIDE。プラグインが豊富
- **Visual Studio Code**: 軽量エディタ。Java Extension Pack を入れることでJava開発が可能

### プロジェクト構成の基本

\`\`\`
my-java-project/
├── src/
│   └── main/
│       └── java/
│           └── com/
│               └── example/
│                   └── Main.java
├── bin/          # コンパイル後の .class ファイル
└── README.md
\`\`\`

\`\`\`java
// src/main/java/com/example/Main.java
package com.example;

public class Main {
    public static void main(String[] args) {
        System.out.println("開発環境のセットアップ完了！");
    }
}
\`\`\`

認定試験では環境構築そのものは問われませんが、\`JAVA_HOME\` や \`PATH\` の概念、
\`javac\` と \`java\` コマンドの違いについては理解しておく必要があります。`,
    },
    {
      id: "1-4",
      title: "Hello World",
      content: `## Hello World

プログラミング学習の第一歩は「Hello World」です。
Javaでの最小限のプログラムを通じて、Javaプログラムの基本構造を理解しましょう。

### 最初のプログラム

\`\`\`java
// HelloWorld.java
public class HelloWorld {
    public static void main(String[] args) {
        System.out.println("Hello, World!");
    }
}
\`\`\`

### プログラムの構造を分解して理解する

\`\`\`java
public class HelloWorld {
    // ↑ クラス宣言
    // - public: どこからでもアクセス可能
    // - class: クラスを定義するキーワード
    // - HelloWorld: クラス名（ファイル名と一致させる必要がある）

    public static void main(String[] args) {
        // ↑ mainメソッド（エントリーポイント）
        // - public: どこからでもアクセス可能
        // - static: インスタンスを生成せずに呼び出せる
        // - void: 戻り値なし
        // - main: メソッド名（JVMが最初に呼び出す特別なメソッド）
        // - String[] args: コマンドライン引数を受け取る配列

        System.out.println("Hello, World!");
        // ↑ 標準出力に文字列を表示
        // - System: java.lang パッケージのクラス
        // - out: 標準出力ストリーム（PrintStream型）
        // - println: 文字列を出力して改行する
    }
}
\`\`\`

### ファイル名のルール

Javaでは**ソースファイル名はpublicクラス名と一致**させなければなりません。

\`\`\`java
// ファイル名: HelloWorld.java（正しい）
public class HelloWorld {
    public static void main(String[] args) {
        System.out.println("Hello, World!");
    }
}

// ファイル名: Hello.java にすると → コンパイルエラー！
\`\`\`

### mainメソッドの正しい宣言

mainメソッドのシグネチャは厳密に決まっています。以下はすべて有効な宣言です。

\`\`\`java
// 標準的な宣言
public static void main(String[] args) { }

// static と public の順序は入れ替え可能
static public void main(String[] args) { }

// 引数の変数名は自由
public static void main(String[] arguments) { }

// 可変長引数でもOK
public static void main(String... args) { }
\`\`\`

以下はmainメソッドとして**無効**な宣言です。

\`\`\`java
// static がない → エントリーポイントとして認識されない
public void main(String[] args) { }

// 戻り値が void でない
public static int main(String[] args) { return 0; }

// 引数が String[] でない
public static void main(int[] args) { }
\`\`\`

### println と print の違い

\`\`\`java
public class PrintDemo {
    public static void main(String[] args) {
        System.out.println("行1");  // 出力後に改行する
        System.out.println("行2");  // 出力後に改行する

        System.out.print("A");     // 改行しない
        System.out.print("B");     // 改行しない
        System.out.println("C");   // 改行する

        // 出力結果:
        // 行1
        // 行2
        // ABC
    }
}
\`\`\`

認定試験では、mainメソッドの正しいシグネチャや、ファイル名とクラス名の関係がよく問われます。`,
    },
    {
      id: "1-5",
      title: "コンパイルと実行の流れ",
      content: `## コンパイルと実行の流れ

Javaプログラムは「コンパイル」と「実行」の2段階を経て動作します。
この仕組みがプラットフォーム非依存を実現する鍵となっています。

### ソースコードからバイトコードへ

\`\`\`
[ソースコード]     [コンパイル]     [バイトコード]      [実行]
HelloWorld.java  →  javac      →  HelloWorld.class  →  java (JVM)
\`\`\`

### コンパイルの実行

\`\`\`bash
# ソースファイルをコンパイルする
javac HelloWorld.java

# 成功すると HelloWorld.class が生成される
# エラーがある場合はコンパイルエラーが表示される
\`\`\`

\`\`\`bash
# 複数ファイルを同時にコンパイル
javac Main.java Sub.java

# ディレクトリ内のすべての .java ファイルをコンパイル
javac *.java

# 出力先ディレクトリを指定
javac -d bin src/HelloWorld.java
\`\`\`

### プログラムの実行

\`\`\`bash
# バイトコードを実行する（.class 拡張子は付けない）
java HelloWorld

# パッケージがある場合
java com.example.HelloWorld

# クラスパスを指定して実行
java -cp bin com.example.HelloWorld
\`\`\`

### コンパイルエラーと実行時エラー

Javaには2種類のエラーがあります。この違いを理解することは非常に重要です。

\`\`\`java
// コンパイルエラーの例（javac で検出される）
public class CompileErrorDemo {
    public static void main(String[] args) {
        // セミコロン忘れ → コンパイルエラー
        System.out.println("Hello")

        // 型の不一致 → コンパイルエラー
        int x = "abc";

        // 未宣言の変数 → コンパイルエラー
        System.out.println(undeclaredVar);
    }
}
\`\`\`

\`\`\`java
// 実行時エラーの例（java で実行中に発生）
public class RuntimeErrorDemo {
    public static void main(String[] args) {
        // ゼロ除算 → ArithmeticException
        int result = 10 / 0;

        // 配列の範囲外アクセス → ArrayIndexOutOfBoundsException
        int[] arr = new int[3];
        arr[5] = 10;

        // null参照 → NullPointerException
        String str = null;
        str.length();
    }
}
\`\`\`

### Java 11以降のシングルファイル実行

Java 11から、単一のソースファイルであればコンパイルなしで直接実行できるようになりました。

\`\`\`bash
# 従来の方法（2ステップ）
javac HelloWorld.java
java HelloWorld

# Java 11以降（1ステップで実行可能）
java HelloWorld.java
\`\`\`

ただし、この方法には制限があります。
- 単一のソースファイルのみ対応
- 他のクラスファイルへの依存がある場合は使えない
- \`.class\` ファイルは生成されない（メモリ上でコンパイルして直接実行）

### バイトコードの確認

\`\`\`bash
# javap コマンドでバイトコードの内容を確認できる
javap HelloWorld.class

# 詳細なバイトコードを表示
javap -c HelloWorld.class

# 出力例:
# Compiled from "HelloWorld.java"
# public class HelloWorld {
#   public HelloWorld();
#   public static void main(java.lang.String[]);
# }
\`\`\`

### 試験で問われるポイント

| 項目 | コマンド | 入力 | 出力 |
|:---|:---|:---|:---|
| コンパイル | \`javac\` | \`.java\` ファイル | \`.class\` ファイル |
| 実行 | \`java\` | クラス名（拡張子なし） | プログラムの実行結果 |
| 逆アセンブル | \`javap\` | \`.class\` ファイル | バイトコードの内容 |

\`javac\` には \`.java\` 拡張子が必要ですが、\`java\` コマンドにはクラス名のみを指定する（拡張子は不要）という点が試験でよく問われます。`,
    },
  ],
};
