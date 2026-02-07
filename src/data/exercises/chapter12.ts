import { Exercise } from "@/types/exercise";

export const chapter12Exercises: Exercise[] = [
  {
    type: "multiple_choice",
    id: "12-mc-1",
    question:
      "次のコードの出力結果として正しいものはどれですか？\n```java\npublic class Main {\n    public static void main(String[] args) {\n        try {\n            System.out.print(\"A\");\n            int x = 10 / 0;\n            System.out.print(\"B\");\n        } catch (ArithmeticException e) {\n            System.out.print(\"C\");\n        } finally {\n            System.out.print(\"D\");\n        }\n        System.out.print(\"E\");\n    }\n}\n```",
    options: ["ABCDE", "ACDE", "ACD", "ACE"],
    correctIndexes: [1],
    explanation:
      "`10 / 0` で `ArithmeticException` が発生するため、`\"B\"` は出力されません。例外が `catch` ブロックでキャッチされ `\"C\"` が出力されます。`finally` ブロックは必ず実行されるので `\"D\"` が出力されます。例外が処理されたので、`try-catch-finally` の後の `\"E\"` も出力されます。結果は `ACDE` です。",
  },
  {
    type: "multiple_choice",
    id: "12-mc-2",
    question:
      "Javaの例外階層について正しいものをすべて選びなさい。",
    options: [
      "ErrorはThrowableのサブクラスである",
      "RuntimeExceptionはチェック例外である",
      "IOExceptionは非チェック例外である",
      "チェック例外はtry-catchまたはthrowsで処理する必要がある",
    ],
    correctIndexes: [0, 3],
    explanation:
      "Javaの例外階層は `Throwable` → `Error`/`Exception` です。`Error` は `Throwable` のサブクラスで、システムエラーを表します。`RuntimeException` は**非チェック例外**（コンパイラによる処理強制なし）です。`IOException` は `Exception` のサブクラスで**チェック例外**です。チェック例外は `try-catch` で捕捉するか `throws` で宣言する必要があります。",
  },
  {
    type: "multiple_choice",
    id: "12-mc-3",
    question:
      "次のコードの出力結果として正しいものはどれですか？\n```java\npublic class Main {\n    static String test() {\n        try {\n            return \"try\";\n        } finally {\n            return \"finally\";\n        }\n    }\n    public static void main(String[] args) {\n        System.out.println(test());\n    }\n}\n```",
    options: ["try", "finally", "tryfinally", "コンパイルエラー"],
    correctIndexes: [1],
    explanation:
      "`finally` ブロック内の `return` は `try` ブロック内の `return` を上書きします。`finally` ブロックは `try` ブロックの `return` の前に必ず実行されるため、最終的に `\"finally\"` が返されます。ただし、`finally` ブロックで `return` するのはバッドプラクティスです（警告が出る場合もあります）。",
  },
  {
    type: "multiple_choice",
    id: "12-mc-4",
    question:
      "try-with-resources文について正しいものをすべて選びなさい。",
    options: [
      "リソースはAutoCloseableインターフェースを実装する必要がある",
      "リソースは宣言順の逆順でクローズされる",
      "catch節とfinally節は必須である",
      "Java 9以降、tryブロックの外で宣言された事実上finalな変数もリソースとして使用できる",
    ],
    correctIndexes: [0, 1, 3],
    explanation:
      "try-with-resources で使用するリソースは `AutoCloseable`（または `Closeable`）インターフェースを実装している必要があります。リソースは宣言順の逆順でクローズされます。`catch` と `finally` は省略可能です。Java 9以降は `try` ブロック外で宣言した事実上 `final` な変数をリソースとして使えるようになりました。",
  },
  {
    type: "multiple_choice",
    id: "12-mc-5",
    question:
      "次のコードでコンパイルエラーになる行はどれですか？\n```java\npublic class Main {\n    public static void main(String[] args) {\n        try {\n            throw new Exception(\"error\");   // 行1\n        } catch (RuntimeException e) {       // 行2\n            System.out.println(\"Runtime\");\n        } catch (Exception e) {              // 行3\n            System.out.println(\"Exception\");\n        } catch (ArithmeticException e) {    // 行4\n            System.out.println(\"Arithmetic\");\n        }\n    }\n}\n```",
    options: [
      "行1",
      "行2",
      "行3",
      "行4",
    ],
    correctIndexes: [3],
    explanation:
      "`catch` ブロックは上から順に評価されるため、サブクラスの例外をスーパークラスの例外より後に記述するとコンパイルエラーになります。行3の `catch (Exception e)` は `ArithmeticException` を含むすべての例外をキャッチするため、行4の `catch (ArithmeticException e)` は到達不能コードとなりコンパイルエラーになります。",
  },
  {
    type: "multiple_choice",
    id: "12-mc-6",
    question:
      "次のコードの出力結果として正しいものはどれですか？\n```java\npublic class Main {\n    public static void main(String[] args) {\n        try {\n            System.out.print(\"1\");\n            try {\n                System.out.print(\"2\");\n                int[] arr = new int[0];\n                arr[0] = 1;\n            } catch (ArrayIndexOutOfBoundsException e) {\n                System.out.print(\"3\");\n            } finally {\n                System.out.print(\"4\");\n            }\n            System.out.print(\"5\");\n        } catch (Exception e) {\n            System.out.print(\"6\");\n        } finally {\n            System.out.print(\"7\");\n        }\n    }\n}\n```",
    options: [
      "1234567",
      "12345",
      "123457",
      "123467",
    ],
    correctIndexes: [2],
    explanation:
      "ネストされた `try-catch` の動作を追跡します。外側の `try` で \"1\" 出力。内側の `try` で \"2\" 出力後、`ArrayIndexOutOfBoundsException` 発生。内側の `catch` で \"3\" 出力。内側の `finally` で \"4\" 出力。内側のブロック完了後、外側の `try` の続き \"5\" 出力。外側の `catch` は不要（例外は内側で処理済み）。外側の `finally` で \"7\" 出力。結果は \"123457\" です。",
  },
  {
    type: "multiple_choice",
    id: "12-mc-7",
    question:
      "マルチキャッチ構文について正しいものをすべて選びなさい。\n```java\ntry {\n    // 処理\n} catch (IOException | SQLException e) {\n    e.printStackTrace();\n}\n```",
    options: [
      "パイプ（|）で複数の例外型を1つのcatchブロックでキャッチできる",
      "マルチキャッチの例外変数eは暗黙的にfinalである",
      "継承関係にある例外型をマルチキャッチで指定できる",
      "Java 7以降で使用可能な機能である",
    ],
    correctIndexes: [0, 1, 3],
    explanation:
      "マルチキャッチ（Java 7以降）では `|` で複数の例外型を1つの `catch` ブロックで処理できます。例外変数 `e` は暗黙的に `final` であり、再代入できません。ただし、継承関係にある例外（例: `Exception | IOException`）はコンパイルエラーになります（サブクラス型が冗長なため）。",
  },
  {
    type: "multiple_choice",
    id: "12-mc-8",
    question:
      "次のメソッドのオーバーライドについてコンパイルエラーになるものはどれですか？\n```java\nclass Parent {\n    void method() throws IOException {}\n}\n```",
    options: [
      "class Child extends Parent { void method() throws FileNotFoundException {} }",
      "class Child extends Parent { void method() {} }",
      "class Child extends Parent { void method() throws IOException {} }",
      "class Child extends Parent { void method() throws Exception {} }",
    ],
    correctIndexes: [3],
    explanation:
      "オーバーライドする際、throws句の例外は親クラスと同じか、そのサブクラスでなければなりません。`FileNotFoundException` は `IOException` のサブクラスなのでOK。throws句を省略するのもOK（例外をスローしないことを示す）。`IOException` そのものもOK。しかし `Exception` は `IOException` のスーパークラスなので、より広い例外を宣言することになりコンパイルエラーです。",
  },
  {
    type: "multiple_choice",
    id: "12-mc-9",
    question:
      "Suppressed Exceptions（抑制された例外）について正しいものをすべて選びなさい。",
    options: [
      "try-with-resourcesでclose()中に発生した例外はsuppressed exceptionになる",
      "getSuppressed()メソッドで取得できる",
      "suppressed exceptionは完全に無視される",
      "addSuppressed()メソッドで手動で追加することもできる",
    ],
    correctIndexes: [0, 1, 3],
    explanation:
      "try-with-resources で `try` ブロック内で例外が発生し、さらに `close()` でも例外が発生した場合、`close()` の例外はsuppressed exception（抑制された例外）として元の例外に付加されます。`getSuppressed()` で取得可能で、`addSuppressed()` で手動追加もできます。suppressed exceptionは無視されるわけではなく、スタックトレースにも表示されます。",
  },
  {
    type: "multiple_choice",
    id: "12-mc-10",
    question:
      "次のコードの出力結果として正しいものはどれですか？\n```java\npublic class Main {\n    static int count = 0;\n    static int divide(int a, int b) {\n        try {\n            count++;\n            return a / b;\n        } catch (ArithmeticException e) {\n            count++;\n            throw e;\n        } finally {\n            count++;\n        }\n    }\n    public static void main(String[] args) {\n        try {\n            divide(10, 0);\n        } catch (ArithmeticException e) {\n            System.out.println(\"caught\");\n        }\n        System.out.println(count);\n    }\n}\n```",
    options: [
      "caught\\n2",
      "caught\\n3",
      "3",
      "caught\\n1",
    ],
    correctIndexes: [1],
    explanation:
      "`divide(10, 0)` の実行を追跡します。`try` 内で `count++`（count=1）、`10/0` で例外発生。`catch` 内で `count++`（count=2）、`throw e` で例外を再スロー。ただし `finally` は必ず実行されるので `count++`（count=3）。main側の `catch` で \"caught\" 出力。最終的に count=3 です。`finally` は例外の再スロー前に実行されます。",
  },
  {
    type: "multiple_choice",
    id: "12-mc-11",
    question:
      "次のコードについて正しいものはどれですか？\n```java\npublic class Main {\n    public static void main(String[] args) {\n        try {\n            String s = null;\n            s.length();\n        } catch (NullPointerException e) {\n            System.out.println(\"NPE\");\n        } catch (RuntimeException e) {\n            System.out.println(\"Runtime\");\n        } catch (Exception e) {\n            System.out.println(\"Exception\");\n        }\n    }\n}\n```",
    options: [
      "NPE",
      "Runtime",
      "Exception",
      "コンパイルエラー：catchの順序が不正",
    ],
    correctIndexes: [0],
    explanation:
      "`catch` ブロックは上から順に評価されます。`NullPointerException` は最初の `catch` ブロックにマッチするため \"NPE\" が出力されます。サブクラスの例外をスーパークラスより先に記述しているのは正しい順序です。もし `Exception` を最初に書くと、以降の `catch` が到達不能になりコンパイルエラーになります。",
  },
  {
    type: "multiple_choice",
    id: "12-mc-12",
    question:
      "次のコードの出力結果として正しいものはどれですか？\n```java\npublic class Main {\n    static int test() {\n        int x = 0;\n        try {\n            x = 1;\n            return x;\n        } finally {\n            x = 2;\n        }\n    }\n    public static void main(String[] args) {\n        System.out.println(test());\n    }\n}\n```",
    options: [
      "0",
      "1",
      "2",
      "コンパイルエラー",
    ],
    correctIndexes: [1],
    explanation:
      "`try` ブロックの `return x` が実行される時点で、戻り値（1）が確定します。その後 `finally` ブロックが実行されて `x = 2` になりますが、`return` の戻り値は既に確定しているため変更されません。`finally` でローカル変数を変更しても `return` の値には影響しません。ただし、`finally` で `return` 文を書くと戻り値が上書きされます。",
  },
  {
    type: "multiple_choice",
    id: "12-mc-13",
    question:
      "チェック例外と非チェック例外について正しいものをすべて選びなさい。",
    options: [
      "NullPointerExceptionは非チェック例外である",
      "ClassNotFoundExceptionはチェック例外である",
      "Errorクラスのサブクラスはチェック例外である",
      "RuntimeExceptionのサブクラスでも、throwsで宣言することは可能である",
    ],
    correctIndexes: [0, 1, 3],
    explanation:
      "`NullPointerException` は `RuntimeException` のサブクラスなので非チェック例外です。`ClassNotFoundException` は `Exception` のサブクラス（`RuntimeException` ではない）なのでチェック例外です。`Error` のサブクラス（`OutOfMemoryError` など）は非チェック例外です。非チェック例外でも `throws` で宣言することは構文上可能です（強制されないだけです）。",
  },
  {
    type: "fill_in_blank",
    id: "12-fb-1",
    description:
      "try-with-resources文を使ったファイル読み込みのコードを完成させてください。",
    code: `import java.io.*;

public class Main {
    public static void main(String[] args) {
        ____ (BufferedReader br = new BufferedReader(new FileReader("data.txt"))) {
            String line;
            while ((line = br.readLine()) != null) {
                System.out.println(line);
            }
        } ____ (IOException e) {
            e.printStackTrace();
        }
    }
}`,
    blanks: [
      { id: "b1", acceptedAnswers: ["try"] },
      { id: "b2", acceptedAnswers: ["catch"] },
    ],
    explanation:
      "`try-with-resources` 文では `try` の後の括弧 `()` 内にリソースを宣言します。`BufferedReader` は `AutoCloseable` を実装しているため、`try` ブロック終了時に自動的に `close()` が呼ばれます。明示的な `finally` ブロックでの `close()` 呼び出しが不要になります。",
  },
  {
    type: "fill_in_blank",
    id: "12-fb-2",
    description:
      "カスタム例外クラスの定義を完成させてください。チェック例外として定義します。",
    code: `class InsufficientFundsException ____ Exception {
    private double amount;

    InsufficientFundsException(double amount) {
        ____("残高不足: " + amount + "円足りません");
        this.amount = amount;
    }

    double getAmount() {
        return amount;
    }
}`,
    blanks: [
      { id: "b1", acceptedAnswers: ["extends"] },
      { id: "b2", acceptedAnswers: ["super"] },
    ],
    explanation:
      "カスタムチェック例外は `Exception` クラスを `extends` して作成します。コンストラクタ内で `super(メッセージ)` を呼び出すことで、例外メッセージを設定します。非チェック例外として定義したい場合は `RuntimeException` を継承します。",
  },
  {
    type: "fill_in_blank",
    id: "12-fb-3",
    description:
      "メソッドがチェック例外をスローすることを宣言するコードを完成させてください。",
    code: `import java.io.*;

public class FileProcessor {
    public String readFile(String path) ____ IOException {
        BufferedReader reader = new BufferedReader(new FileReader(path));
        try {
            return reader.readLine();
        } finally {
            reader.close();
        }
    }

    public void process() {
        try {
            String content = readFile("data.txt");
            System.out.println(content);
        } catch (____) {
            System.out.println("ファイル読み込みエラー");
        }
    }
}`,
    blanks: [
      { id: "b1", acceptedAnswers: ["throws"] },
      { id: "b2", acceptedAnswers: ["IOException e", "IOException ex"] },
    ],
    explanation:
      "`throws` キーワードはメソッドシグネチャの一部として、そのメソッドがチェック例外をスローする可能性があることを宣言します。`throw` と `throws` の違いに注意してください。`throw` は例外を実際にスローする文、`throws` はメソッド宣言で例外の可能性を示します。呼び出し側は `try-catch` で捕捉するか、さらに `throws` で上位に伝播させる必要があります。",
  },
  {
    type: "fill_in_blank",
    id: "12-fb-4",
    description:
      "マルチキャッチ構文を使って、複数の例外を1つのcatchブロックで処理するコードを完成させてください。",
    code: `import java.io.*;
import java.sql.*;

public class Main {
    public static void main(String[] args) {
        try {
            // IOExceptionまたはSQLExceptionが発生する可能性のある処理
            processData();
        } catch (IOException ____ SQLException e) {
            System.out.println("エラー: " + e.____());
        }
    }

    static void processData() throws IOException, SQLException {
        throw new IOException("ファイルエラー");
    }
}`,
    blanks: [
      { id: "b1", acceptedAnswers: ["|"] },
      { id: "b2", acceptedAnswers: ["getMessage"] },
    ],
    explanation:
      "マルチキャッチ（Java 7以降）では `|` 演算子で複数の例外型を1つの `catch` ブロックで処理できます。`getMessage()` は `Throwable` クラスのメソッドで、例外のメッセージ文字列を返します。マルチキャッチの例外変数は暗黙的に `final` であり、`catch` ブロック内で再代入することはできません。",
  },
  {
    type: "fill_in_blank",
    id: "12-fb-5",
    description:
      "例外チェーン（例外の連鎖）を使って、元の例外を新しい例外にラップするコードを完成させてください。",
    code: `class BusinessException extends Exception {
    BusinessException(String message, Throwable ____) {
        super(message, cause);
    }
}

public class Main {
    static void process() throws BusinessException {
        try {
            int result = 10 / 0;
        } catch (ArithmeticException e) {
            ____ new BusinessException("計算処理に失敗しました", e);
        }
    }

    public static void main(String[] args) {
        try {
            process();
        } catch (BusinessException e) {
            System.out.println(e.getMessage());
            System.out.println("原因: " + e.getCause());
        }
    }
}`,
    blanks: [
      { id: "b1", acceptedAnswers: ["cause"] },
      { id: "b2", acceptedAnswers: ["throw"] },
    ],
    explanation:
      "例外チェーン（Exception Chaining）は、低レベルの例外をより適切なビジネス例外でラップする技法です。`super(message, cause)` でメッセージと原因例外を渡します。`throw` で新しい例外をスローし、`getCause()` で元の例外を取得できます。これにより、元のエラー情報を失わずに適切な抽象レベルの例外を伝播できます。",
  },
  {
    type: "fill_in_blank",
    id: "12-fb-6",
    description:
      "try-with-resourcesで複数のリソースを宣言するコードを完成させてください。",
    code: `import java.io.*;

public class Main {
    public static void main(String[] args) {
        try (FileReader fr = new FileReader("input.txt")____
             BufferedReader br = new BufferedReader(fr)) {
            String line = br.readLine();
            System.out.println(line);
        } catch (IOException e) {
            e.____();
        }
    }
}`,
    blanks: [
      { id: "b1", acceptedAnswers: [";"] },
      { id: "b2", acceptedAnswers: ["printStackTrace"] },
    ],
    explanation:
      "try-with-resources で複数のリソースを宣言する場合、セミコロン `;` で区切ります。リソースはクローズ時に宣言順の逆順で閉じられます（`br` が先にクローズされ、次に `fr`）。`printStackTrace()` は例外のスタックトレースを標準エラー出力に出力するメソッドです。",
  },
  {
    type: "fill_in_blank",
    id: "12-fb-7",
    description:
      "assertを使って事前条件をチェックするコードを完成させてください。",
    code: `public class Calculator {
    static double sqrt(double n) {
        ____ n >= 0 : "負の値は受け付けません: " + n;
        return Math.sqrt(n);
    }

    public static void main(String[] args) {
        System.out.println(sqrt(16));
        System.out.println(sqrt(-4));
    }
}`,
    blanks: [
      { id: "b1", acceptedAnswers: ["assert"] },
    ],
    explanation:
      "`assert` 文は条件が `false` の場合に `AssertionError` をスローします。`assert 条件 : メッセージ` の形式で、エラーメッセージを指定できます。assertは `-ea`（enable assertions）オプション付きで実行しないとチェックされません。本番コードのバリデーションには `IllegalArgumentException` 等を使うべきで、assertはデバッグ目的で使用します。",
  },
  {
    type: "code_writing",
    id: "12-cw-1",
    description:
      "カスタム例外InvalidAgeExceptionを作成し、年齢のバリデーションを行うプログラムを作成してください。年齢が0未満または150を超える場合にInvalidAgeExceptionをスローしてください。InvalidAgeExceptionはRuntimeExceptionを継承する非チェック例外として作成してください。",
    starterCode: `// InvalidAgeExceptionをここに定義

public class AgeValidator {
    // validateメソッドをここに定義

    public static void main(String[] args) {
        try {
            validate(25);   // OK
            validate(-5);   // 例外
        } catch (InvalidAgeException e) {
            System.out.println(e.getMessage());
        }
    }
}`,
    expectedOutput: "年齢25は有効です\n不正な年齢: -5",
    keywords: ["extends", "RuntimeException", "throw new"],
    sampleAnswer: `class InvalidAgeException extends RuntimeException {
    private int age;

    InvalidAgeException(int age) {
        super("不正な年齢: " + age);
        this.age = age;
    }

    int getAge() {
        return age;
    }
}

public class AgeValidator {
    static void validate(int age) {
        if (age < 0 || age > 150) {
            throw new InvalidAgeException(age);
        }
        System.out.println("年齢" + age + "は有効です");
    }

    public static void main(String[] args) {
        try {
            validate(25);
            validate(-5);
        } catch (InvalidAgeException e) {
            System.out.println(e.getMessage());
        }
    }
}`,
    explanation:
      "カスタム例外を `RuntimeException` のサブクラスとして作成すると非チェック例外になり、呼び出し側で `try-catch` や `throws` 宣言が強制されません。`throw new` で例外を明示的にスローします。`super(メッセージ)` で親クラスのコンストラクタにメッセージを渡すことで、`getMessage()` で取得できるようになります。",
  },
  {
    type: "code_writing",
    id: "12-cw-2",
    description:
      "AutoCloseableを実装したカスタムリソースクラスMyResourceを作成してください。コンストラクタで\"Resource opened\"、close()で\"Resource closed\"、doWork()で\"Working...\"を出力します。try-with-resourcesで使用し、doWork()の後に意図的に例外をスローして、リソースが自動的にクローズされることを確認してください。",
    starterCode: `// MyResourceクラスをここに定義

public class Main {
    public static void main(String[] args) {
        // try-with-resourcesでMyResourceを使用してください
    }
}`,
    expectedOutput: "Resource opened\nWorking...\nResource closed\nException caught: Something went wrong",
    keywords: ["AutoCloseable", "try", "close"],
    sampleAnswer: `class MyResource implements AutoCloseable {
    MyResource() {
        System.out.println("Resource opened");
    }

    void doWork() {
        System.out.println("Working...");
    }

    @Override
    public void close() {
        System.out.println("Resource closed");
    }
}

public class Main {
    public static void main(String[] args) {
        try (MyResource res = new MyResource()) {
            res.doWork();
            throw new RuntimeException("Something went wrong");
        } catch (RuntimeException e) {
            System.out.println("Exception caught: " + e.getMessage());
        }
    }
}`,
    explanation:
      "`AutoCloseable` インターフェースの `close()` メソッドを実装すると、`try-with-resources` で自動的にリソースのクローズが行われます。例外が発生しても `close()` は確実に呼び出されます。出力順序は「Working...」→「Resource closed」→「Exception caught: ...」となり、例外がキャッチされる前にリソースがクローズされることがわかります。",
  },
  {
    type: "code_writing",
    id: "12-cw-3",
    description:
      "例外の再スローとカスタム例外チェーンを実装してください。DataAccessExceptionクラス（チェック例外）を作成し、UserRepositoryクラスのfindUser(int id)メソッドでは、idが0以下の場合にIllegalArgumentExceptionをスロー、idが999の場合にDataAccessExceptionをスローしてください。呼び出し側で各例外を適切にハンドリングしてください。",
    starterCode: `// DataAccessExceptionをここに定義

// UserRepositoryクラスをここに定義

public class Main {
    public static void main(String[] args) {
        UserRepository repo = new UserRepository();
        // id=1, id=0, id=999 をそれぞれ試してください
    }
}`,
    expectedOutput: "ユーザー1を取得しました\n不正なID: IDは正の整数である必要があります\nデータアクセスエラー: ユーザー999の取得に失敗",
    keywords: ["extends", "Exception", "throw", "throws", "try", "catch"],
    sampleAnswer: `class DataAccessException extends Exception {
    DataAccessException(String message) {
        super(message);
    }

    DataAccessException(String message, Throwable cause) {
        super(message, cause);
    }
}

class UserRepository {
    String findUser(int id) throws DataAccessException {
        if (id <= 0) {
            throw new IllegalArgumentException("IDは正の整数である必要があります");
        }
        if (id == 999) {
            throw new DataAccessException("ユーザー" + id + "の取得に失敗");
        }
        return "ユーザー" + id + "を取得しました";
    }
}

public class Main {
    public static void main(String[] args) {
        UserRepository repo = new UserRepository();
        int[] ids = {1, 0, 999};
        for (int id : ids) {
            try {
                System.out.println(repo.findUser(id));
            } catch (IllegalArgumentException e) {
                System.out.println("不正なID: " + e.getMessage());
            } catch (DataAccessException e) {
                System.out.println("データアクセスエラー: " + e.getMessage());
            }
        }
    }
}`,
    explanation:
      "この例では2種類の例外を使い分けています。`IllegalArgumentException`（非チェック例外）はプログラムのバグを示し、`DataAccessException`（チェック例外）は外部リソースのエラーを示します。チェック例外は `throws` で宣言が必要ですが、非チェック例外は不要です。呼び出し側で各例外を別の `catch` ブロックで処理し、適切なエラーメッセージを表示しています。",
  },
  {
    type: "code_writing",
    id: "12-cw-4",
    description:
      "try-with-resourcesで複数のAutoCloseableリソースを管理し、suppressed exceptionの動作を確認するプログラムを作成してください。ResourceAとResourceBの2つのリソースを作成し、ResourceAのclose()で例外をスロー、ResourceBのclose()でも例外をスローするようにしてください。tryブロック内でも例外をスローし、suppressed exceptionをgetSuppressed()で取得して表示してください。",
    starterCode: `// ResourceA, ResourceBをここに定義

public class Main {
    public static void main(String[] args) {
        // try-with-resourcesで両方のリソースを使用してください
    }
}`,
    expectedOutput: "メイン例外: main error\n抑制された例外: close B error\n抑制された例外: close A error",
    keywords: ["AutoCloseable", "getSuppressed", "try"],
    sampleAnswer: `class ResourceA implements AutoCloseable {
    @Override
    public void close() throws Exception {
        throw new Exception("close A error");
    }
}

class ResourceB implements AutoCloseable {
    @Override
    public void close() throws Exception {
        throw new Exception("close B error");
    }
}

public class Main {
    public static void main(String[] args) {
        try (ResourceA a = new ResourceA(); ResourceB b = new ResourceB()) {
            throw new Exception("main error");
        } catch (Exception e) {
            System.out.println("メイン例外: " + e.getMessage());
            for (Throwable suppressed : e.getSuppressed()) {
                System.out.println("抑制された例外: " + suppressed.getMessage());
            }
        }
    }
}`,
    explanation:
      "try-with-resources では、tryブロック内で例外が発生し、close() でも例外が発生した場合、close() の例外はsuppressed exception（抑制された例外）として主例外に追加されます。リソースは宣言順の逆順（B→A）でクローズされるため、suppressed exceptionも逆順で追加されます。`getSuppressed()` で配列として取得でき、デバッグに役立ちます。",
  },
  {
    type: "code_writing",
    id: "12-cw-5",
    description:
      "例外処理のベストプラクティスを実装した簡易的な銀行口座クラスを作成してください。BankAccountクラスにdeposit(int amount)とwithdraw(int amount)メソッドを実装し、以下の例外を適切に使い分けてください。\n- 金額が0以下: IllegalArgumentException（\"金額は正の値を指定してください\"）\n- 残高不足: InsufficientBalanceException（チェック例外、\"残高不足です。現在の残高: {balance}円\"）\ngetBalance()で残高を返してください。",
    starterCode: `// InsufficientBalanceExceptionをここに定義

// BankAccountクラスをここに定義

public class Main {
    public static void main(String[] args) {
        BankAccount account = new BankAccount();
        // deposit, withdraw操作を行い、例外をハンドリングしてください
    }
}`,
    expectedOutput: "残高: 10000円\n5000円引き出しました。残高: 5000円\n残高不足です。現在の残高: 5000円\n金額は正の値を指定してください",
    keywords: ["extends", "Exception", "throw", "throws"],
    sampleAnswer: `class InsufficientBalanceException extends Exception {
    private int balance;

    InsufficientBalanceException(int balance) {
        super("残高不足です。現在の残高: " + balance + "円");
        this.balance = balance;
    }

    int getBalance() {
        return balance;
    }
}

class BankAccount {
    private int balance = 0;

    void deposit(int amount) {
        if (amount <= 0) {
            throw new IllegalArgumentException("金額は正の値を指定してください");
        }
        balance += amount;
    }

    void withdraw(int amount) throws InsufficientBalanceException {
        if (amount <= 0) {
            throw new IllegalArgumentException("金額は正の値を指定してください");
        }
        if (amount > balance) {
            throw new InsufficientBalanceException(balance);
        }
        balance -= amount;
    }

    int getBalance() {
        return balance;
    }
}

public class Main {
    public static void main(String[] args) {
        BankAccount account = new BankAccount();
        try {
            account.deposit(10000);
            System.out.println("残高: " + account.getBalance() + "円");

            account.withdraw(5000);
            System.out.println("5000円引き出しました。残高: " + account.getBalance() + "円");

            account.withdraw(8000);
        } catch (InsufficientBalanceException e) {
            System.out.println(e.getMessage());
        }

        try {
            account.deposit(-100);
        } catch (IllegalArgumentException e) {
            System.out.println(e.getMessage());
        }
    }
}`,
    explanation:
      "この例では、プログラミングエラー（不正な引数）には非チェック例外 `IllegalArgumentException` を、回復可能なビジネスエラー（残高不足）にはチェック例外 `InsufficientBalanceException` を使い分けています。チェック例外は呼び出し側にハンドリングを強制するため、見逃しを防げます。非チェック例外はプログラムの修正で解決すべきエラーに使用します。",
  },
];
