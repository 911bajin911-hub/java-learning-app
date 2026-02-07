import { Exercise } from "@/types/exercise";

export const chapter1Exercises: Exercise[] = [
  {
    type: "multiple_choice",
    id: "1-mc-1",
    question: "Javaプログラムの実行に必要なものはどれですか？",
    options: ["JDK のみ", "JRE のみ", "JDK と JRE の両方", "JVM のみ"],
    correctIndexes: [1],
    explanation:
      "Javaプログラムの**実行**にはJRE（Java Runtime Environment）があれば十分です。JDKは開発（コンパイル）に必要です。JREにはJVMが含まれています。",
  },
  {
    type: "multiple_choice",
    id: "1-mc-2",
    question: "Javaソースファイルの拡張子として正しいものはどれですか？",
    options: [".class", ".java", ".jar", ".jdk"],
    correctIndexes: [1],
    explanation:
      "Javaのソースファイルは `.java` 拡張子を使います。`.class` はコンパイル後のバイトコードファイル、`.jar` はJavaアーカイブファイルです。",
  },
  {
    type: "multiple_choice",
    id: "1-mc-3",
    question: "以下のうち、JVMの役割として正しいものをすべて選びなさい。",
    options: [
      "バイトコードを実行する",
      "ソースコードをコンパイルする",
      "ガベージコレクションを行う",
      "HTMLを表示する",
    ],
    correctIndexes: [0, 2],
    explanation:
      "JVM（Java Virtual Machine）はバイトコードの実行とガベージコレクション（不要メモリの自動解放）を担当します。コンパイルはjavacコンパイラの役割です。",
  },
  {
    type: "fill_in_blank",
    id: "1-fb-1",
    description:
      "Javaプログラムのエントリーポイント（開始地点）となるメソッドのシグネチャを完成させてください。",
    code: `public class Main {
    public static void ____(____ args) {
        System.out.println("Hello!");
    }
}`,
    blanks: [
      { id: "b1", acceptedAnswers: ["main"] },
      { id: "b2", acceptedAnswers: ["String[]", "String []"] },
    ],
    explanation:
      "Javaのエントリーポイントは `public static void main(String[] args)` です。この形式は固定で、引数名 `args` は変更可能ですが、シグネチャ自体は変えられません。",
  },
  {
    type: "fill_in_blank",
    id: "1-fb-2",
    description: "Javaソースファイルをコンパイルするコマンドを完成させてください。",
    code: `$ ____ Main.java`,
    blanks: [{ id: "b1", acceptedAnswers: ["javac"] }],
    explanation:
      "`javac` コマンドでJavaソースファイル（.java）をバイトコード（.class）にコンパイルします。実行は `java Main` で行います。",
  },
  {
    type: "multiple_choice",
    id: "1-mc-4",
    question:
      '次のコードの出力結果は何ですか？\n```java\npublic class Test {\n    public static void main(String[] args) {\n        System.out.println("Java" + "Gold");\n    }\n}\n```',
    options: ["Java Gold", "JavaGold", "Java+Gold", "コンパイルエラー"],
    correctIndexes: [1],
    explanation:
      "文字列の `+` 演算子は文字列を連結します。空白は自動で追加されないため、結果は `JavaGold` になります。",
  },
  {
    type: "code_writing",
    id: "1-cw-1",
    description:
      '自分の名前を表示する "Hello, [名前]!" というプログラムを書いてください。System.out.println を使用すること。',
    starterCode: `public class Hello {
    public static void main(String[] args) {
        // ここにコードを書いてください

    }
}`,
    expectedOutput: "Hello, ",
    keywords: ["System.out.println", "Hello,"],
    sampleAnswer: `public class Hello {
    public static void main(String[] args) {
        System.out.println("Hello, Taro!");
    }
}`,
    explanation:
      "`System.out.println()` は文字列を標準出力に表示し改行します。文字列はダブルクォーテーションで囲みます。",
  },
  {
    type: "multiple_choice",
    id: "1-mc-5",
    question: "Javaの「Write Once, Run Anywhere」を実現しているのは何ですか？",
    options: ["JDK", "JVM（バイトコード）", "IDE", "OS"],
    correctIndexes: [1],
    explanation:
      "Javaはソースコードをバイトコードにコンパイルし、各プラットフォーム上のJVMがそれを実行するため、プラットフォーム非依存が実現されています。",
  },
  {
    type: "fill_in_blank",
    id: "1-fb-3",
    description: "コンパイルされたクラスファイルを実行するコマンドを完成させてください（Main.classを実行）。",
    code: `$ ____ Main`,
    blanks: [{ id: "b1", acceptedAnswers: ["java"] }],
    explanation:
      "`java` コマンドでコンパイル済みのクラスファイルを実行します。実行時には `.class` 拡張子は不要です。",
  },
  {
    type: "multiple_choice",
    id: "1-mc-6",
    question: "JDKに含まれるツールはどれですか？（すべて選択）",
    options: ["javac（コンパイラ）", "java（実行環境）", "javadoc（ドキュメント生成）", "JVM"],
    correctIndexes: [0, 1, 2, 3],
    explanation:
      "JDK（Java Development Kit）にはコンパイラ（javac）、実行コマンド（java）、ドキュメント生成（javadoc）のほか、JVMも含まれています。JDK ⊃ JRE ⊃ JVM の関係です。",
  },
  // ======== 以下、追加問題 (15問) ========
  {
    type: "multiple_choice",
    id: "1-mc-7",
    question:
      "次のコードをコンパイル・実行しようとした場合、どうなりますか？\n```java\npublic class Hello {\n    public static void main(String args) {\n        System.out.println(\"Hello\");\n    }\n}\n```",
    options: [
      "Hello と表示される",
      "コンパイルは成功するが、実行時に main メソッドが見つからないエラーになる",
      "コンパイルエラーになる",
      "空の出力になる",
    ],
    correctIndexes: [1],
    explanation:
      "引数が `String args`（配列でない）でもコンパイルは成功しますが、JVMが認識する main メソッドのシグネチャは `main(String[])` なので、実行時に `Main method not found` エラーが発生します。",
  },
  {
    type: "multiple_choice",
    id: "1-mc-8",
    question: "Javaのバイトコードについて正しい説明をすべて選びなさい。",
    options: [
      "バイトコードは .class ファイルに格納される",
      "バイトコードは人間が直接読める形式である",
      "バイトコードはJVMが解釈・実行する中間コード形式である",
      "バイトコードは特定のOSでのみ動作する",
    ],
    correctIndexes: [0, 2],
    explanation:
      "バイトコードは `.class` ファイルに格納される中間コード形式で、JVMが解釈・実行します。プラットフォーム非依存であり、バイナリ形式なので人間が直接読むことはできません。",
  },
  {
    type: "multiple_choice",
    id: "1-mc-9",
    question:
      "ソースファイル `MyApp.java` に `public class MyApp` と `class Helper` の2つのクラスが定義されています。コンパイル後に生成されるファイルはいくつですか？",
    options: [
      "1つ（MyApp.class のみ）",
      "2つ（MyApp.class と Helper.class）",
      "1つ（MyApp_Helper.class）",
      "コンパイルエラーになる",
    ],
    correctIndexes: [1],
    explanation:
      "Javaコンパイラはソースファイル内のクラスごとに個別の `.class` ファイルを生成します。したがって `MyApp.class` と `Helper.class` の2つが生成されます。",
  },
  {
    type: "multiple_choice",
    id: "1-mc-10",
    question:
      "次のうち、Javaの予約語（キーワード）として正しいものをすべて選びなさい。",
    options: ["class", "main", "static", "String"],
    correctIndexes: [0, 2],
    explanation:
      "`class` と `static` はJavaの予約語です。`main` はメソッド名として慣習的に使われますが予約語ではありません。`String` はクラス名であり予約語ではありません。",
  },
  {
    type: "multiple_choice",
    id: "1-mc-11",
    question:
      "Javaプログラムのコンパイルと実行の順序として正しいものはどれですか？",
    options: [
      "ソースコード → JVM → バイトコード → 実行",
      "ソースコード → javac → バイトコード → JVM → 実行",
      "ソースコード → java → バイトコード → javac → 実行",
      "ソースコード → javac → 機械語 → OS → 実行",
    ],
    correctIndexes: [1],
    explanation:
      "Javaプログラムはまず `javac` でソースコードからバイトコード（.class）にコンパイルされ、その後 JVM がバイトコードを解釈・実行します。直接機械語にはなりません。",
  },
  {
    type: "multiple_choice",
    id: "1-mc-12",
    question:
      "次のコードでコンパイルエラーになる行はどれですか？\n```java\n1: public class Sample {\n2:     public static void main(String[] args) {\n3:         System.out.println(\"Line 1\");\n4:         System.out.println(\"Line 2\")\n5:     }\n6: }\n```",
    options: [
      "1行目",
      "3行目",
      "4行目（セミコロン欠落）",
      "5行目",
    ],
    correctIndexes: [2],
    explanation:
      "Javaの各文の末尾にはセミコロン `;` が必要です。4行目にセミコロンがないため、コンパイルエラーになります。",
  },
  {
    type: "multiple_choice",
    id: "1-mc-13",
    question:
      "`System.out.print()` と `System.out.println()` の違いとして正しいものはどれですか？",
    options: [
      "`print()` は文字列を出力し改行しない、`println()` は出力後に改行する",
      "`print()` は数値のみ、`println()` は文字列のみ出力できる",
      "違いはない（同じ動作をする）",
      "`print()` はエラー出力、`println()` は標準出力に出力する",
    ],
    correctIndexes: [0],
    explanation:
      "`System.out.print()` は出力後に改行せず、`System.out.println()` は出力後に改行を追加します。どちらも文字列・数値を含むさまざまな型を出力できます。",
  },
  {
    type: "multiple_choice",
    id: "1-mc-14",
    question:
      "Javaソースファイル名とクラス名の関係について正しいものはどれですか？",
    options: [
      "ファイル名とpublicクラス名は一致しなければならない",
      "ファイル名は任意で、クラス名と無関係でよい",
      "1つのファイルに複数のpublicクラスを定義できる",
      "ファイル名は小文字でなければならない",
    ],
    correctIndexes: [0],
    explanation:
      "publicクラスが存在する場合、ソースファイル名はそのクラス名と完全に一致しなければなりません（大文字小文字も含む）。1つのファイルにpublicクラスは1つまでです。",
  },
  {
    type: "fill_in_blank",
    id: "1-fb-4",
    description:
      "標準エラー出力にメッセージを出力するコードを完成させてください。",
    code: `public class ErrorOutput {
    public static void main(String[] args) {
        System.____.____(\"エラーが発生しました\");
    }
}`,
    blanks: [
      { id: "b1", acceptedAnswers: ["err"] },
      { id: "b2", acceptedAnswers: ["println"] },
    ],
    explanation:
      "`System.err.println()` は標準エラー出力にメッセージを出力します。`System.out` が標準出力、`System.err` が標準エラー出力です。",
  },
  {
    type: "fill_in_blank",
    id: "1-fb-5",
    description:
      "パッケージ宣言を完成させてください。このクラスは com.example パッケージに属します。",
    code: `____ com.example;

public class App {
    public static void main(String[] args) {
        System.out.println("Hello");
    }
}`,
    blanks: [{ id: "b1", acceptedAnswers: ["package"] }],
    explanation:
      "`package` キーワードでクラスが属するパッケージを宣言します。パッケージ宣言はソースファイルの先頭（コメントを除く）に記述する必要があります。",
  },
  {
    type: "fill_in_blank",
    id: "1-fb-6",
    description:
      "他のパッケージのクラスを使用するためのインポート文を完成させてください。",
    code: `____ java.util.Scanner;

public class Input {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
    }
}`,
    blanks: [{ id: "b1", acceptedAnswers: ["import"] }],
    explanation:
      "`import` 文で他のパッケージに属するクラスをインポートできます。`java.lang` パッケージのクラス（String, System等）は自動インポートされるため、明示的なimportは不要です。",
  },
  {
    type: "fill_in_blank",
    id: "1-fb-7",
    description:
      "Javaの単一行コメントの書き方を完成させてください。",
    code: `public class Comment {
    public static void main(String[] args) {
        ____ これは単一行コメントです
        System.out.println("Hello");
    }
}`,
    blanks: [{ id: "b1", acceptedAnswers: ["//"] }],
    explanation:
      "Javaの単一行コメントは `//` で始まります。複数行コメントは `/* ... */`、Javadocコメントは `/** ... */` を使います。",
  },
  {
    type: "code_writing",
    id: "1-cw-2",
    description:
      "コマンドライン引数で受け取った名前を使って「ようこそ、○○さん！」と表示するプログラムを書いてください。引数がない場合は「ようこそ、ゲストさん！」と表示してください。",
    starterCode: `public class Welcome {
    public static void main(String[] args) {
        // ここにコードを書いてください

    }
}`,
    keywords: ["args", "length", "System.out.println"],
    sampleAnswer: `public class Welcome {
    public static void main(String[] args) {
        if (args.length > 0) {
            System.out.println("ようこそ、" + args[0] + "さん！");
        } else {
            System.out.println("ようこそ、ゲストさん！");
        }
    }
}`,
    explanation:
      "`args` 配列にはコマンドライン引数が格納されます。`args.length` で引数の数を確認し、`args[0]` で最初の引数にアクセスできます。",
  },
  {
    type: "code_writing",
    id: "1-cw-3",
    description:
      "3行にわたって以下のアスキーアートを出力するプログラムを書いてください。\n```\n  *\n ***\n*****\n```\nヒント: System.out.println を3回使いましょう。",
    starterCode: `public class Triangle {
    public static void main(String[] args) {
        // ここにコードを書いてください

    }
}`,
    keywords: ["System.out.println", "*"],
    sampleAnswer: `public class Triangle {
    public static void main(String[] args) {
        System.out.println("  *");
        System.out.println(" ***");
        System.out.println("*****");
    }
}`,
    explanation:
      "`System.out.println()` を複数回呼び出すことで、各行を順番に出力できます。文字列内のスペースも出力に含まれます。",
  },
  {
    type: "code_writing",
    id: "1-cw-4",
    description:
      "複数行コメント（/* ... */）とJavadocコメント（/** ... */）をそれぞれ1つずつ含むプログラムを作成してください。main メソッド内で \"コメントのテスト\" と出力してください。",
    starterCode: `public class CommentTest {
    // ここにコードを書いてください

}`,
    keywords: ["/*", "*/", "/**", "System.out.println"],
    sampleAnswer: `/**
 * コメントのテストを行うクラスです。
 * Javadocコメントはドキュメント生成に使われます。
 */
public class CommentTest {
    /*
     * これは複数行コメントです。
     * コンパイル時には無視されます。
     */
    public static void main(String[] args) {
        System.out.println("コメントのテスト");
    }
}`,
    explanation:
      "Javaには3種類のコメントがあります。`//`（単一行）、`/* ... */`（複数行）、`/** ... */`（Javadoc）。Javadocコメントは `javadoc` ツールでAPIドキュメントを自動生成する際に使用されます。",
  },
];
