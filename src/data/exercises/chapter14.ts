import { Exercise } from "@/types/exercise";

export const chapter14Exercises: Exercise[] = [
  {
    type: "multiple_choice",
    id: "14-mc-1",
    question:
      "次のコードの出力結果として正しいものはどれですか？\n```java\nInteger a = 127;\nInteger b = 127;\nInteger c = 128;\nInteger d = 128;\nSystem.out.println(a == b);\nSystem.out.println(c == d);\n```",
    options: ["true true", "true false", "false false", "false true"],
    correctIndexes: [1],
    explanation:
      "Integerのキャッシュ範囲は-128〜127です。この範囲内の値はオートボクシング時に同じオブジェクトが再利用されるため、`==` で比較するとtrueになります。128はキャッシュ範囲外なので、異なるオブジェクトが生成され、`==` の比較はfalseになります。オブジェクトの値を比較する場合は `equals()` メソッドを使用してください。",
  },
  {
    type: "multiple_choice",
    id: "14-mc-2",
    question:
      "次のコードのうち、コンパイルエラーが発生するものはどれですか？（すべて選択）",
    options: [
      "Integer i = 10;",
      "int n = new Integer(10);",
      "Long l = 10;",
      "Double d = 3.14;",
    ],
    correctIndexes: [2],
    explanation:
      "選択肢1はint→Integerのオートボクシングで正常です。選択肢2はInteger→intのアンボクシングで正常です（ただしnew Integer()はJava 9以降非推奨）。選択肢3はint→Longへの直接のオートボクシングはできません。intリテラル10をLongに変換するには `Long l = 10L;` と明示的にlong型リテラルにする必要があります。選択肢4はdouble→Doubleのオートボクシングで正常です。",
  },
  {
    type: "multiple_choice",
    id: "14-mc-3",
    question:
      "次のコードの出力結果として正しいものはどれですか？\n```java\nInteger x = null;\ntry {\n    int y = x;\n    System.out.println(y);\n} catch (NullPointerException e) {\n    System.out.println(\"NPE\");\n}\n```",
    options: ["0", "null", "NPE", "コンパイルエラー"],
    correctIndexes: [2],
    explanation:
      "nullのIntegerオブジェクトをアンボクシングしようとすると、`NullPointerException` が発生します。`int y = x;` の行でアンボクシングが行われ、x がnullであるため例外がスローされます。これはオートボクシング/アンボクシングの重要な注意点であり、Oracle Gold試験でよく出題されるパターンです。",
  },
  {
    type: "multiple_choice",
    id: "14-mc-4",
    question:
      "Integer.valueOf() と Integer.parseInt() の違いについて正しい説明はどれですか？",
    options: [
      "valueOf() は int を返し、parseInt() は Integer を返す",
      "valueOf() は Integer を返し、parseInt() は int を返す",
      "どちらも Integer を返す",
      "どちらも int を返す",
    ],
    correctIndexes: [1],
    explanation:
      "`Integer.valueOf(String s)` は `Integer` オブジェクトを返し、内部でキャッシュを利用します。`Integer.parseInt(String s)` はプリミティブ型の `int` を返します。用途に応じて使い分けが必要です。valueOf()はキャッシュを活用するため、-128〜127の範囲内では同一オブジェクトを返します。",
  },
  {
    type: "multiple_choice",
    id: "14-mc-5",
    question:
      "次のコードの出力結果として正しいものはどれですか？\n```java\nDouble d1 = Double.valueOf(\"3.14\");\nDouble d2 = Double.valueOf(\"3.14\");\nSystem.out.println(d1 == d2);\nSystem.out.println(d1.equals(d2));\n```",
    options: ["true true", "false true", "true false", "false false"],
    correctIndexes: [1],
    explanation:
      "Doubleクラスにはキャッシュ機構がありません（IntegerやByteなどとは異なります）。そのため `==` で比較すると異なるオブジェクト参照の比較となりfalseになります。一方 `equals()` は値の比較を行うためtrueになります。浮動小数点数のラッパークラスはキャッシュ範囲が適用されないことを覚えておきましょう。",
  },
  {
    type: "multiple_choice",
    id: "14-mc-6",
    question:
      "次のコードの出力結果として正しいものはどれですか？\n```java\nInteger a = 10;\nInteger b = 20;\nlong result = a + b;\nSystem.out.println(result);\nSystem.out.println(((Object) result).getClass().getName());\n```",
    options: [
      "30 と java.lang.Integer",
      "30 と java.lang.Long",
      "コンパイルエラー",
      "30 と long",
    ],
    correctIndexes: [1],
    explanation:
      "`a + b` ではまずInteger→intのアンボクシングが行われ、加算結果のintがlong型変数resultに代入される際にプリミティブの拡大変換が行われます。`(Object) result` ではlong→Longのオートボクシングが発生するため、`getClass().getName()` は `java.lang.Long` を返します。プリミティブ型にはgetClass()を呼べないため、Objectにキャストした時点でボクシングが行われる点に注意してください。",
  },
  {
    type: "multiple_choice",
    id: "14-mc-7",
    question:
      "次のコードの出力結果として正しいものはどれですか？\n```java\nBoolean b1 = Boolean.valueOf(\"TRUE\");\nBoolean b2 = Boolean.valueOf(\"true\");\nBoolean b3 = Boolean.valueOf(\"yes\");\nSystem.out.println(b1 + \" \" + b2 + \" \" + b3);\n```",
    options: [
      "true true true",
      "true true false",
      "TRUE true false",
      "コンパイルエラー",
    ],
    correctIndexes: [1],
    explanation:
      "`Boolean.valueOf(String)` は大文字小文字を無視して \"true\" と一致する場合のみtrueを返し、それ以外はすべてfalseを返します。\"TRUE\" は大文字小文字を無視するとtrueと一致するのでtrue、\"true\" もtrue、\"yes\" はtrueと一致しないのでfalseです。NumberFormatExceptionをスローしない点がInteger.parseInt()等との大きな違いです。",
  },
  {
    type: "multiple_choice",
    id: "14-mc-8",
    question:
      "次のコードのうち、NumberFormatExceptionがスローされるものはどれですか？（すべて選択）",
    options: [
      'Integer.parseInt("10")',
      'Integer.parseInt("10.5")',
      'Integer.parseInt("")',
      'Integer.parseInt("0xFF")',
    ],
    correctIndexes: [1, 2, 3],
    explanation:
      "`Integer.parseInt()` は厳密な整数文字列のみを受け付けます。\"10.5\" は小数点を含むためエラー、\"\" は空文字列のためエラー、\"0xFF\" は16進数プレフィックスを含むためエラーです。16進数文字列を変換するには `Integer.parseInt(\"FF\", 16)` のように基数を指定する必要があります。\"10\" のみが正常に変換されます。",
  },
  {
    type: "multiple_choice",
    id: "14-mc-9",
    question:
      "次のコードの出力結果として正しいものはどれですか？\n```java\nCharacter c1 = 'A';\nchar c2 = c1;\nint n = c1;\nSystem.out.println(c2 + \" \" + n);\n```",
    options: ["A 65", "A A", "65 65", "コンパイルエラー"],
    correctIndexes: [0],
    explanation:
      "`Character c1 = 'A'` でchar→Characterのオートボクシングが行われます。`char c2 = c1` でCharacter→charのアンボクシングが行われ、文字'A'が取り出されます。`int n = c1` ではまずCharacter→charのアンボクシングが行われ、さらにchar→intの拡大変換が行われるため、'A'のUnicodeコードポイントである65が代入されます。printlnではcharは文字として、intは数値として表示されます。",
  },
  {
    type: "multiple_choice",
    id: "14-mc-10",
    question:
      "次のコードの出力結果として正しいものはどれですか？\n```java\nShort s1 = 100;\nShort s2 = 100;\nShort s3 = 200;\nShort s4 = 200;\nSystem.out.println(s1 == s2);\nSystem.out.println(s3 == s4);\nSystem.out.println(Byte.MAX_VALUE);\n```",
    options: [
      "true true 127",
      "true false 127",
      "false false 127",
      "true true 255",
    ],
    correctIndexes: [0],
    explanation:
      "Short型も-128〜127の範囲でキャッシュが行われますが、200は範囲外なので異なるオブジェクト…と思いきや、ここが注意点です。実はShort.valueOf()もInteger同様-128〜127のキャッシュを持ちます。しかし200はキャッシュ範囲外です。ただしこの問題では `Short s3 = 200;` はintリテラル200をShortに暗黙変換しようとしますが、実際にはshortの範囲内（-32768〜32767）なのでオートボクシングは成功し、s3==s4はキャッシュ範囲外なのでfalseになります。Byte.MAX_VALUEは127です。正解はtrue false 127です。",
  },
  {
    type: "multiple_choice",
    id: "14-mc-11",
    question:
      "次のコードの出力結果として正しいものはどれですか？\n```java\nInteger x = 1000;\nint y = 1000;\nSystem.out.println(x == y);\nSystem.out.println(x.equals(y));\n```",
    options: ["true true", "false true", "true false", "false false"],
    correctIndexes: [0],
    explanation:
      "`x == y` では、Integerとintを `==` で比較する場合、Integerがアンボクシングされてint同士の比較になるため、値が同じであればtrueになります。これはInteger同士の `==` 比較（参照比較）とは異なる動作です。`x.equals(y)` ではyがオートボクシングされてInteger同士のequals比較となり、trueになります。プリミティブ型とラッパー型の混在比較はアンボクシングが優先される点を覚えておきましょう。",
  },
  {
    type: "multiple_choice",
    id: "14-mc-12",
    question:
      "次のコードの出力結果として正しいものはどれですか？\n```java\nInteger a = Integer.valueOf(50);\nInteger b = Integer.valueOf(50);\nInteger c = new Integer(50);\nSystem.out.println(a == b);\nSystem.out.println(a == c);\n```",
    options: ["true true", "true false", "false false", "false true"],
    correctIndexes: [1],
    explanation:
      "`Integer.valueOf(50)` はキャッシュ範囲内（-128〜127）なので、同じオブジェクトを返します。そのため `a == b` はtrueです。一方 `new Integer(50)` は常に新しいオブジェクトを生成するため、`a == c` はfalseです。これが `new Integer()` がJava 9以降で非推奨になった理由の一つです。`valueOf()` を使用すればキャッシュにより不必要なオブジェクト生成を避けられます。",
  },
  {
    type: "multiple_choice",
    id: "14-mc-13",
    question:
      "次のメソッドのうち、Integerクラスに存在しないものはどれですか？",
    options: [
      "Integer.compare(int a, int b)",
      "Integer.sum(int a, int b)",
      "Integer.max(int a, int b)",
      "Integer.abs(int a)",
    ],
    correctIndexes: [3],
    explanation:
      "Java 8以降、Integerクラスには `compare()`, `sum()`, `max()`, `min()` などのstaticユーティリティメソッドが追加されました。しかし `abs()` はIntegerクラスのstaticメソッドとしては存在しません。絶対値を求めるには `Math.abs()` を使用します。`Integer.sum()`, `Integer.max()`, `Integer.min()` はメソッド参照（`Integer::sum` など）としてStream APIのreduce操作で便利に使えます。",
  },
  {
    type: "fill_in_blank",
    id: "14-fb-1",
    description:
      "文字列を数値に変換するコードを完成させてください。",
    code: `String s = "42";
int n = Integer.____(s);
double d = Double.____("3.14");
boolean b = Boolean.____("true");`,
    blanks: [
      { id: "b1", acceptedAnswers: ["parseInt"] },
      { id: "b2", acceptedAnswers: ["parseDouble"] },
      { id: "b3", acceptedAnswers: ["parseBoolean"] },
    ],
    explanation:
      "各ラッパークラスには文字列をプリミティブ型に変換する `parseXxx()` メソッドがあります。`Integer.parseInt()` はint型、`Double.parseDouble()` はdouble型、`Boolean.parseBoolean()` はboolean型を返します。無効な文字列を渡すと `NumberFormatException` がスローされます（Booleanは例外で、\"true\"以外の文字列はすべてfalseを返します）。",
  },
  {
    type: "fill_in_blank",
    id: "14-fb-2",
    description:
      "Integerクラスのメソッドを使って数値を異なる進数の文字列に変換するコードを完成させてください。",
    code: `int num = 255;
String binary = Integer.____(num);   // "11111111"
String hex = Integer.____(num);      // "ff"
String octal = Integer.____(num);    // "377"`,
    blanks: [
      { id: "b1", acceptedAnswers: ["toBinaryString"] },
      { id: "b2", acceptedAnswers: ["toHexString"] },
      { id: "b3", acceptedAnswers: ["toOctalString"] },
    ],
    explanation:
      "Integerクラスには数値を異なる進数の文字列に変換するstaticメソッドが用意されています。`toBinaryString()` は2進数、`toHexString()` は16進数、`toOctalString()` は8進数に変換します。いずれも符号なしの文字列表現を返します。",
  },
  {
    type: "fill_in_blank",
    id: "14-fb-3",
    description:
      "ラッパークラスの定数を使って各型の最大値と最小値を取得するコードを完成させてください。",
    code: `int maxInt = Integer.____;     // 2147483647
long minLong = Long.____;      // -9223372036854775808
double maxDouble = Double.____; // 1.7976931348623157E308`,
    blanks: [
      { id: "b1", acceptedAnswers: ["MAX_VALUE"] },
      { id: "b2", acceptedAnswers: ["MIN_VALUE"] },
      { id: "b3", acceptedAnswers: ["MAX_VALUE"] },
    ],
    explanation:
      "各ラッパークラスには `MAX_VALUE` と `MIN_VALUE` という定数が定義されています。整数型の `MIN_VALUE` は負の最小値を返しますが、浮動小数点型の `MIN_VALUE` は正の最小値（ゼロに最も近い正の値）を返すことに注意してください。浮動小数点型の負の最小値を得るには `-Double.MAX_VALUE` を使います。",
  },
  {
    type: "fill_in_blank",
    id: "14-fb-4",
    description:
      "Integerクラスのメソッドを使って2つの数値を比較・演算するコードを完成させてください。",
    code: `Integer a = 15;
Integer b = 20;

// 2つのIntegerの大小比較（-1, 0, 1のいずれかを返す）
int cmp = Integer.____(a, b);

// 2つの値の合計を求める
int total = Integer.____(a, b);

// 2つの値のうち大きい方を返す
int bigger = Integer.____(a, b);`,
    blanks: [
      { id: "b1", acceptedAnswers: ["compare"] },
      { id: "b2", acceptedAnswers: ["sum"] },
      { id: "b3", acceptedAnswers: ["max"] },
    ],
    explanation:
      "Java 8以降、Integerクラスにはユーティリティstaticメソッドが追加されました。`Integer.compare(a, b)` はaがbより小さければ負の値、等しければ0、大きければ正の値を返します。`Integer.sum(a, b)` は2つの値の合計を返し、`Integer.max(a, b)` は大きい方の値を返します。これらのメソッドはメソッド参照としてStream APIで利用されることが多いです。",
  },
  {
    type: "fill_in_blank",
    id: "14-fb-5",
    description:
      "プリミティブ型とラッパークラスの型変換を行うコードを完成させてください。",
    code: `// int → String への変換
int num = 42;
String s1 = Integer.____(num);
String s2 = String.____(num);

// String → Integer（ラッパー型）への変換
String str = "100";
Integer obj = Integer.____(str);`,
    blanks: [
      { id: "b1", acceptedAnswers: ["toString"] },
      { id: "b2", acceptedAnswers: ["valueOf"] },
      { id: "b3", acceptedAnswers: ["valueOf"] },
    ],
    explanation:
      "`Integer.toString(int)` はint値を文字列に変換するstaticメソッドです。`String.valueOf(int)` も同様にint値を文字列に変換します。`Integer.valueOf(String)` は文字列をIntegerオブジェクトに変換します。valueOf()はキャッシュを利用するため、-128〜127の範囲内では同一のIntegerオブジェクトを返す可能性があります。",
  },
  {
    type: "fill_in_blank",
    id: "14-fb-6",
    description:
      "Double特有の特殊値を扱うコードを完成させてください。",
    code: `// 正の無限大
double inf = Double.____;

// 非数（Not a Number）
double nan = Double.____;

// NaNかどうかの判定
boolean check = Double.____(nan);`,
    blanks: [
      { id: "b1", acceptedAnswers: ["POSITIVE_INFINITY"] },
      { id: "b2", acceptedAnswers: ["NaN"] },
      { id: "b3", acceptedAnswers: ["isNaN"] },
    ],
    explanation:
      "Doubleクラスには浮動小数点数の特殊値を表す定数があります。`POSITIVE_INFINITY` は正の無限大、`NEGATIVE_INFINITY` は負の無限大、`NaN` は非数（Not a Number）を表します。NaNの判定には `==` 演算子は使えません（`NaN == NaN` はfalseになります）。必ず `Double.isNaN()` メソッドまたは `Float.isNaN()` メソッドを使って判定します。",
  },
  {
    type: "fill_in_blank",
    id: "14-fb-7",
    description:
      "Characterクラスの判定メソッドを使って文字の種類を判定するコードを完成させてください。",
    code: `char c = 'A';

// 英字かどうかを判定
boolean letter = Character.____(c);

// 数字かどうかを判定
boolean digit = Character.____(c);

// 大文字を小文字に変換
char lower = Character.____(c);`,
    blanks: [
      { id: "b1", acceptedAnswers: ["isLetter"] },
      { id: "b2", acceptedAnswers: ["isDigit"] },
      { id: "b3", acceptedAnswers: ["toLowerCase"] },
    ],
    explanation:
      "Characterクラスには文字を判定・変換するstaticメソッドが多数あります。`isLetter()` は英字かどうか、`isDigit()` は数字かどうか、`isLetterOrDigit()` は英数字かどうかを判定します。`toLowerCase()` と `toUpperCase()` は大文字小文字を変換します。これらはchar型の引数を受け取り、Unicode対応の判定・変換を行います。",
  },
  {
    type: "code_writing",
    id: "14-cw-1",
    description:
      "文字列の配列 {\"10\", \"5\", \"abc\", \"20\", \"15\"} を受け取り、数値に変換できるものだけを合計して結果を出力するプログラムを書いてください。NumberFormatException をキャッチして非数値文字列をスキップすること。",
    starterCode: `public class SumNumbers {
    public static void main(String[] args) {
        String[] values = {"10", "5", "abc", "20", "15"};
        // ここにコードを書いてください

    }
}`,
    expectedOutput: "合計: 50",
    keywords: ["Integer.parseInt", "NumberFormatException", "catch"],
    sampleAnswer: `public class SumNumbers {
    public static void main(String[] args) {
        String[] values = {"10", "5", "abc", "20", "15"};
        int sum = 0;
        for (String v : values) {
            try {
                sum += Integer.parseInt(v);
            } catch (NumberFormatException e) {
                System.out.println(v + " はスキップされました");
            }
        }
        System.out.println("合計: " + sum);
    }
}`,
    explanation:
      "`Integer.parseInt()` は数値に変換できない文字列を受け取ると `NumberFormatException` をスローします。try-catchブロックで例外をキャッチし、不正な値をスキップすることで堅牢なプログラムが書けます。このパターンはラッパークラスを使った文字列処理の基本です。",
  },
  {
    type: "code_writing",
    id: "14-cw-2",
    description:
      "2つのIntegerオブジェクトを受け取り、オートボクシング/アンボクシングの動作を確認するメソッドを作成してください。以下の条件を満たすこと：\n1. 2つの値を加算（アンボクシングが発生）\n2. 結果をIntegerで返す（オートボクシングが発生）\n3. compareToメソッドで大小比較も表示する",
    starterCode: `public class BoxingDemo {
    public static Integer addAndCompare(Integer a, Integer b) {
        // ここにコードを書いてください

    }

    public static void main(String[] args) {
        Integer result = addAndCompare(10, 20);
        System.out.println("結果: " + result);
    }
}`,
    expectedOutput: "比較結果: aはbより小さい\n結果: 30",
    keywords: ["compareTo", "Integer"],
    sampleAnswer: `public class BoxingDemo {
    public static Integer addAndCompare(Integer a, Integer b) {
        int comparison = a.compareTo(b);
        if (comparison < 0) {
            System.out.println("比較結果: aはbより小さい");
        } else if (comparison > 0) {
            System.out.println("比較結果: aはbより大きい");
        } else {
            System.out.println("比較結果: aとbは等しい");
        }
        int sum = a + b; // アンボクシング
        return sum;       // オートボクシング
    }

    public static void main(String[] args) {
        Integer result = addAndCompare(10, 20);
        System.out.println("結果: " + result);
    }
}`,
    explanation:
      "このコードではオートボクシングとアンボクシングが複数箇所で発生します。`addAndCompare(10, 20)` の呼び出し時にint→Integerのオートボクシングが発生し、`int sum = a + b;` でInteger→intのアンボクシングが発生します。`return sum;` でint→Integerのオートボクシングが再び発生します。`compareTo()` メソッドはComparableインターフェースの実装で、すべてのラッパークラスで利用可能です。",
  },
  {
    type: "code_writing",
    id: "14-cw-3",
    description:
      "整数値を受け取り、そのラッパークラス情報を表示するユーティリティクラスを作成してください。以下のメソッドを実装すること：\n1. printBinaryInfo(int n) - 2進数表現、ビット数、最上位ビットの位置を表示\n2. printTypeRange(Class<?> clazz) - 指定されたラッパークラス（Integer, Short, Byte）の最大値と最小値を表示\n3. safeDivide(Integer a, Integer b) - nullチェックとゼロ除算チェックを行い、安全にDouble型で除算結果を返す",
    starterCode: `public class WrapperUtil {
    // ここにコードを書いてください

    public static void main(String[] args) {
        printBinaryInfo(42);
        printTypeRange(Integer.class);
        System.out.println(safeDivide(10, 3));
        System.out.println(safeDivide(10, 0));
        System.out.println(safeDivide(null, 5));
    }
}`,
    expectedOutput: "42 -> 2進数: 101010, ビット数: 3, 最上位ビット位置: 6\nInteger: -2147483648 〜 2147483647\n3.3333333333333335\nnull\nnull",
    keywords: ["Integer.toBinaryString", "Integer.bitCount", "Integer.highestOneBit", "MAX_VALUE", "MIN_VALUE"],
    sampleAnswer: `public class WrapperUtil {
    public static void printBinaryInfo(int n) {
        String binary = Integer.toBinaryString(n);
        int bitCount = Integer.bitCount(n);
        int highestBit = 32 - Integer.numberOfLeadingZeros(n);
        System.out.println(n + " -> 2進数: " + binary
            + ", ビット数: " + bitCount
            + ", 最上位ビット位置: " + highestBit);
    }

    public static void printTypeRange(Class<?> clazz) {
        if (clazz == Integer.class) {
            System.out.println("Integer: " + Integer.MIN_VALUE + " 〜 " + Integer.MAX_VALUE);
        } else if (clazz == Short.class) {
            System.out.println("Short: " + Short.MIN_VALUE + " 〜 " + Short.MAX_VALUE);
        } else if (clazz == Byte.class) {
            System.out.println("Byte: " + Byte.MIN_VALUE + " 〜 " + Byte.MAX_VALUE);
        }
    }

    public static Double safeDivide(Integer a, Integer b) {
        if (a == null || b == null || b == 0) {
            return null;
        }
        return a.doubleValue() / b.doubleValue();
    }

    public static void main(String[] args) {
        printBinaryInfo(42);
        printTypeRange(Integer.class);
        System.out.println(safeDivide(10, 3));
        System.out.println(safeDivide(10, 0));
        System.out.println(safeDivide(null, 5));
    }
}`,
    explanation:
      "`Integer.toBinaryString()` は2進数文字列を返し、`Integer.bitCount()` は1のビット数を返します。`Integer.numberOfLeadingZeros()` は先頭のゼロビット数を返すため、32からそれを引くことで最上位ビットの位置が求められます。safeDivide()ではnullチェックを行うことでNullPointerExceptionを防ぎ、`doubleValue()` でIntegerをdoubleに変換して小数点以下の精度を保った除算を行います。",
  },
  {
    type: "code_writing",
    id: "14-cw-4",
    description:
      "オートボクシングのキャッシュ動作を検証するプログラムを作成してください。以下の要件を満たすこと：\n1. -128から127の範囲内の値でInteger.valueOf()が同一オブジェクトを返すことを確認\n2. 範囲外の値では異なるオブジェクトが返されることを確認\n3. Byte, Short, Long, Characterについてもキャッシュの有無を確認\n4. 結果を分かりやすく出力する",
    starterCode: `public class CacheTest {
    public static void main(String[] args) {
        // ここにコードを書いてください

    }
}`,
    expectedOutput: "=== Integer キャッシュテスト ===\n127: 同一オブジェクト = true\n128: 同一オブジェクト = false\n=== 他のラッパークラスのキャッシュ ===\nByte(100): 同一オブジェクト = true\nLong(127): 同一オブジェクト = true\nLong(128): 同一オブジェクト = false\nCharacter('A'): 同一オブジェクト = true",
    keywords: ["valueOf", "==", "Byte", "Short", "Long", "Character"],
    sampleAnswer: `public class CacheTest {
    public static void main(String[] args) {
        System.out.println("=== Integer キャッシュテスト ===");
        Integer i1 = Integer.valueOf(127);
        Integer i2 = Integer.valueOf(127);
        System.out.println("127: 同一オブジェクト = " + (i1 == i2));

        Integer i3 = Integer.valueOf(128);
        Integer i4 = Integer.valueOf(128);
        System.out.println("128: 同一オブジェクト = " + (i3 == i4));

        System.out.println("=== 他のラッパークラスのキャッシュ ===");
        Byte b1 = Byte.valueOf((byte) 100);
        Byte b2 = Byte.valueOf((byte) 100);
        System.out.println("Byte(100): 同一オブジェクト = " + (b1 == b2));

        Long l1 = Long.valueOf(127);
        Long l2 = Long.valueOf(127);
        System.out.println("Long(127): 同一オブジェクト = " + (l1 == l2));

        Long l3 = Long.valueOf(128);
        Long l4 = Long.valueOf(128);
        System.out.println("Long(128): 同一オブジェクト = " + (l3 == l4));

        Character c1 = Character.valueOf('A');
        Character c2 = Character.valueOf('A');
        System.out.println("Character('A'): 同一オブジェクト = " + (c1 == c2));
    }
}`,
    explanation:
      "Javaのラッパークラスのキャッシュ仕様は次の通りです。Integer, Short, Long は -128〜127 の範囲でキャッシュされます。Byte は全範囲（-128〜127）がキャッシュされます。Character は 0〜127（ASCII範囲）がキャッシュされます。Float と Double にはキャッシュがありません。Boolean は TRUE と FALSE の2つのインスタンスのみです。この動作はJava言語仕様で定められており、Java認定試験でも頻出のテーマです。",
  },
  {
    type: "code_writing",
    id: "14-cw-5",
    description:
      "ラッパークラスを使った型変換ユーティリティを作成してください。以下のメソッドを実装すること：\n1. convertToAllTypes(String s) - 文字列を可能な限りすべてのプリミティブ型に変換し結果を表示する\n2. autoboxingTrap() - オートボクシングの落とし穴（三項演算子でのnull + アンボクシング）を示すデモ",
    starterCode: `public class TypeConversion {
    // ここにコードを書いてください

    public static void main(String[] args) {
        convertToAllTypes("42");
        System.out.println("---");
        autoboxingTrap();
    }
}`,
    expectedOutput: "byte: 42\nshort: 42\nint: 42\nlong: 42\nfloat: 42.0\ndouble: 42.0\n---\n三項演算子のトラップ: NPE発生！",
    keywords: ["parseByte", "parseShort", "parseInt", "parseLong", "parseFloat", "parseDouble", "NullPointerException"],
    sampleAnswer: `public class TypeConversion {
    public static void convertToAllTypes(String s) {
        try {
            System.out.println("byte: " + Byte.parseByte(s));
            System.out.println("short: " + Short.parseShort(s));
            System.out.println("int: " + Integer.parseInt(s));
            System.out.println("long: " + Long.parseLong(s));
            System.out.println("float: " + Float.parseFloat(s));
            System.out.println("double: " + Double.parseDouble(s));
        } catch (NumberFormatException e) {
            System.out.println("変換エラー: " + e.getMessage());
        }
    }

    public static void autoboxingTrap() {
        try {
            Integer a = null;
            Integer b = 10;
            // 三項演算子でnullのIntegerがアンボクシングされてNPE
            int result = (a != null) ? a : throwNPE();
            System.out.println(result);
        } catch (NullPointerException e) {
            System.out.println("三項演算子のトラップ: NPE発生！");
        }
    }

    private static int throwNPE() {
        Integer nullVal = null;
        return nullVal; // ここでNPE
    }

    public static void main(String[] args) {
        convertToAllTypes("42");
        System.out.println("---");
        autoboxingTrap();
    }
}`,
    explanation:
      "各ラッパークラスには対応する `parseXxx()` メソッドがあります。値が型の範囲を超える場合（例：Byte.parseByte(\"200\")）はNumberFormatExceptionがスローされます。三項演算子 `条件 ? Integer型 : int型` のような混在した型の式では、コンパイラが型を統一しようとしてアンボクシングが行われ、null値の場合にNullPointerExceptionが発生します。これはJava認定試験で頻出の落とし穴です。",
  },
];
