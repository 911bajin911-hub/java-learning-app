import { Exercise } from "@/types/exercise";

export const chapter13Exercises: Exercise[] = [
  {
    type: "multiple_choice",
    id: "13-mc-1",
    question:
      "次のコードの出力結果として正しいものはどれですか？\n```java\npublic class Main {\n    public static void main(String[] args) {\n        String s1 = \"Hello\";\n        String s2 = \"Hello\";\n        String s3 = new String(\"Hello\");\n        System.out.println(s1 == s2);\n        System.out.println(s1 == s3);\n        System.out.println(s1.equals(s3));\n    }\n}\n```",
    options: [
      "true\\ntrue\\ntrue",
      "true\\nfalse\\ntrue",
      "false\\nfalse\\ntrue",
      "true\\nfalse\\nfalse",
    ],
    correctIndexes: [1],
    explanation:
      "文字列リテラル `\"Hello\"` はString Poolに格納され、同じリテラルは同じ参照を共有するため `s1 == s2` は `true` です。`new String(\"Hello\")` はヒープに新しいオブジェクトを作成するため `s1 == s3` は `false` です。`equals()` は内容を比較するため `s1.equals(s3)` は `true` です。文字列の比較には常に `equals()` を使うべきです。",
  },
  {
    type: "multiple_choice",
    id: "13-mc-2",
    question:
      "StringBuilderとStringBufferの違いについて正しいものをすべて選びなさい。",
    options: [
      "StringBuilderはスレッドセーフではない",
      "StringBufferはスレッドセーフである（synchronizedメソッド）",
      "StringBuilderの方がStringBufferより一般的に高速である",
      "StringBuilderとStringBufferは同じクラスを継承している",
    ],
    correctIndexes: [0, 1, 2, 3],
    explanation:
      "`StringBuilder` はスレッドセーフではなく、シングルスレッド環境で高速に動作します。`StringBuffer` は `synchronized` メソッドによりスレッドセーフですが、その分パフォーマンスが劣ります。両方とも `AbstractStringBuilder` クラスを継承しています。マルチスレッド環境でなければ `StringBuilder` を使うのが推奨されます。",
  },
  {
    type: "multiple_choice",
    id: "13-mc-3",
    question:
      "次のコードの出力結果として正しいものはどれですか？\n```java\npublic class Main {\n    public static void main(String[] args) {\n        String s = \"Java Programming\";\n        System.out.println(s.substring(5, 11));\n        System.out.println(s.indexOf(\"gram\"));\n        System.out.println(s.replace('a', 'o'));\n    }\n}\n```",
    options: [
      "Progra\\n9\\nJovo Progromming",
      "Progra\\n10\\nJovo Progromming",
      "Program\\n9\\nJovo Progromming",
      "Progra\\n9\\nJava Programming",
    ],
    correctIndexes: [0],
    explanation:
      "`substring(5, 11)` はインデックス5から10までの文字を返します（終了インデックスは含まない）。\"Java Programming\" のインデックス5は 'P'、10は 'a' なので `\"Progra\"` です。`indexOf(\"gram\")` は `\"gram\"` が始まる位置（インデックス9）を返します。`replace('a', 'o')` はすべての 'a' を 'o' に置換します。`String` は不変なので元の文字列は変更されず、新しい文字列が返されます。",
  },
  {
    type: "multiple_choice",
    id: "13-mc-4",
    question:
      "Java 13以降のテキストブロックについて正しいものをすべて選びなさい。\n```java\nString json = \"\"\"\n        {\n            \"name\": \"Taro\",\n            \"age\": 25\n        }\n        \"\"\";\n```",
    options: [
      "テキストブロックは3つのダブルクォーテーションで囲む",
      "テキストブロック内ではエスケープシーケンスが使えない",
      "閉じの\"\"\"の位置がインデントの基準になる",
      "テキストブロックの結果はString型である",
    ],
    correctIndexes: [0, 2, 3],
    explanation:
      "テキストブロックは `\"\"\"` で開始し `\"\"\"` で終了します。閉じの `\"\"\"` の位置が共通インデントの基準となり、そのインデント分が各行から除去されます。テキストブロック内でも `\\n`、`\\t` などのエスケープシーケンスは使用可能です。テキストブロックの結果は通常の `String` オブジェクトです。",
  },
  {
    type: "multiple_choice",
    id: "13-mc-5",
    question:
      "次のコードの出力結果として正しいものはどれですか？\n```java\npublic class Main {\n    public static void main(String[] args) {\n        StringBuilder sb = new StringBuilder(\"Hello\");\n        sb.append(\" World\");\n        sb.insert(5, \",\");\n        sb.delete(0, 5);\n        System.out.println(sb);\n    }\n}\n```",
    options: [", World", "Hello, World", " World", ",World"],
    correctIndexes: [0],
    explanation:
      "ステップを追って確認します。`sb = \"Hello\"` → `sb.append(\" World\")` で `\"Hello World\"` → `sb.insert(5, \",\")` で `\"Hello, World\"` → `sb.delete(0, 5)` でインデックス0から4（5文字）を削除して `\", World\"` になります。`StringBuilder` は可変（ミュータブル）なので、各操作は同じオブジェクトを変更します。",
  },
  {
    type: "multiple_choice",
    id: "13-mc-6",
    question:
      "次のコードの出力結果として正しいものはどれですか？\n```java\npublic class Main {\n    public static void main(String[] args) {\n        String s = \"Hello\";\n        s.concat(\" World\");\n        s.toUpperCase();\n        System.out.println(s);\n    }\n}\n```",
    options: [
      "HELLO WORLD",
      "Hello World",
      "HELLO",
      "Hello",
    ],
    correctIndexes: [3],
    explanation:
      "`String` は不変（イミュータブル）なオブジェクトです。`concat()` や `toUpperCase()` は新しい `String` オブジェクトを返しますが、元の `s` は変更されません。戻り値を使用していない（`s = s.concat(\" World\")` のように再代入していない）ため、`s` は最初の `\"Hello\"` のままです。これは `String` の不変性に関する重要なポイントです。",
  },
  {
    type: "multiple_choice",
    id: "13-mc-7",
    question:
      "次のコードの出力結果として正しいものはどれですか？\n```java\npublic class Main {\n    public static void main(String[] args) {\n        String s1 = \"Hello\";\n        String s2 = \"Hel\" + \"lo\";\n        String s3 = \"Hel\";\n        String s4 = s3 + \"lo\";\n        System.out.println(s1 == s2);\n        System.out.println(s1 == s4);\n        System.out.println(s1 == s4.intern());\n    }\n}\n```",
    options: [
      "true\\ntrue\\ntrue",
      "true\\nfalse\\ntrue",
      "false\\nfalse\\ntrue",
      "true\\nfalse\\nfalse",
    ],
    correctIndexes: [1],
    explanation:
      "コンパイル時に確定するリテラルの連結 `\"Hel\" + \"lo\"` はコンパイラがString Poolの `\"Hello\"` に最適化するため、`s1 == s2` は `true` です。変数を含む連結 `s3 + \"lo\"` は実行時に新しいオブジェクトを生成するため、`s1 == s4` は `false` です。`intern()` メソッドはString Pool内の参照を返すため、`s1 == s4.intern()` は `true` になります。",
  },
  {
    type: "multiple_choice",
    id: "13-mc-8",
    question:
      "次のコードの出力結果として正しいものはどれですか？\n```java\npublic class Main {\n    public static void main(String[] args) {\n        String s = \"abcabc\";\n        System.out.println(s.indexOf('c'));\n        System.out.println(s.lastIndexOf('c'));\n        System.out.println(s.contains(\"cab\"));\n        System.out.println(s.startsWith(\"abc\"));\n    }\n}\n```",
    options: [
      "2\\n5\\ntrue\\ntrue",
      "3\\n6\\ntrue\\ntrue",
      "2\\n5\\nfalse\\ntrue",
      "2\\n2\\ntrue\\ntrue",
    ],
    correctIndexes: [0],
    explanation:
      "`indexOf('c')` は最初の 'c' のインデックス（2）を返します。`lastIndexOf('c')` は最後の 'c' のインデックス（5）を返します。`contains(\"cab\")` は部分文字列 \"cab\" が含まれるかを判定します（\"abc**abc**\" のインデックス2-4に \"cab\" があるので `true`）。`startsWith(\"abc\")` は先頭が \"abc\" で始まるので `true` です。",
  },
  {
    type: "multiple_choice",
    id: "13-mc-9",
    question:
      "次のString関連メソッドの出力結果として正しいものはどれですか？\n```java\npublic class Main {\n    public static void main(String[] args) {\n        String s = \"  Hello  World  \";\n        System.out.println(\"[\" + s.strip() + \"]\");\n        System.out.println(\"[\" + s.stripLeading() + \"]\");\n        System.out.println(\"[\" + s.stripTrailing() + \"]\");\n    }\n}\n```",
    options: [
      "[Hello  World]\\n[Hello  World  ]\\n[  Hello  World]",
      "[HelloWorld]\\n[HelloWorld  ]\\n[  HelloWorld]",
      "[Hello  World]\\n[  Hello  World]\\n[Hello  World  ]",
      "[Hello World]\\n[Hello World  ]\\n[  Hello World]",
    ],
    correctIndexes: [0],
    explanation:
      "Java 11で追加された `strip()` は前後の空白を除去します（Unicode対応版の `trim()`）。`stripLeading()` は先頭の空白のみ除去し、`stripTrailing()` は末尾の空白のみ除去します。文字列中間の空白は除去されないので \"Hello  World\" の間のスペースはそのまま残ります。",
  },
  {
    type: "multiple_choice",
    id: "13-mc-10",
    question:
      "次のコードの出力結果として正しいものはどれですか？\n```java\npublic class Main {\n    public static void main(String[] args) {\n        String s = \"apple,banana,,cherry,\";\n        String[] parts = s.split(\",\");\n        System.out.println(parts.length);\n        System.out.println(\"[\" + parts[2] + \"]\");\n    }\n}\n```",
    options: [
      "5\\n[]",
      "4\\n[]",
      "5\\n[cherry]",
      "4\\n[cherry]",
    ],
    correctIndexes: [1],
    explanation:
      "`split(\",\")` はカンマで文字列を分割します。末尾の空文字列は `split()` のデフォルト動作で除去されます。結果は `{\"apple\", \"banana\", \"\", \"cherry\"}` の4要素です。`parts[2]` は空文字列 `\"\"` です。末尾の空文字列を保持したい場合は `split(\",\", -1)` と負のlimit値を指定します。",
  },
  {
    type: "multiple_choice",
    id: "13-mc-11",
    question:
      "次のStringBuilderのメソッドチェーンの結果として正しいものはどれですか？\n```java\npublic class Main {\n    public static void main(String[] args) {\n        StringBuilder sb = new StringBuilder(\"ABCDE\");\n        sb.reverse().delete(1, 3).insert(1, \"XY\");\n        System.out.println(sb);\n    }\n}\n```",
    options: [
      "EXYBA",
      "EXYDE",
      "EXYBA",
      "EXYBA",
    ],
    correctIndexes: [0],
    explanation:
      "ステップを追います。`\"ABCDE\"` → `reverse()` で `\"EDCBA\"` → `delete(1, 3)` でインデックス1から2を削除して `\"EBA\"` → `insert(1, \"XY\")` でインデックス1に挿入して `\"EXYBA\"` になります。`StringBuilder` のメソッドは `this` を返すためメソッドチェーンが可能です。",
  },
  {
    type: "multiple_choice",
    id: "13-mc-12",
    question:
      "Java 11以降の String メソッドについて正しいものをすべて選びなさい。",
    options: [
      "isBlank()は空白文字のみで構成される文字列に対してtrueを返す",
      "repeat(n)は文字列をn回繰り返した新しい文字列を返す",
      "lines()は文字列を行ごとに分割したStreamを返す",
      "isEmpty()とisBlank()は同じ結果を返す",
    ],
    correctIndexes: [0, 1, 2],
    explanation:
      "`isBlank()` は文字列が空または空白文字のみの場合に `true` を返します。`repeat(n)` は文字列をn回繰り返します（例: `\"ab\".repeat(3)` → `\"ababab\"`）。`lines()` は改行で分割した `Stream<String>` を返します。`isEmpty()` は長さ0のみ `true`、`isBlank()` は空白のみでも `true` なので、`\" \".isEmpty()` は `false`、`\" \".isBlank()` は `true` と異なります。",
  },
  {
    type: "multiple_choice",
    id: "13-mc-13",
    question:
      "次のコードの出力結果として正しいものはどれですか？\n```java\npublic class Main {\n    public static void main(String[] args) {\n        char[] chars = {'J', 'a', 'v', 'a'};\n        String s1 = new String(chars);\n        String s2 = String.valueOf(chars);\n        String s3 = \"Java\";\n        System.out.println(s1 == s2);\n        System.out.println(s1.equals(s2));\n        System.out.println(s2 == s3);\n        System.out.println(s1.intern() == s3);\n    }\n}\n```",
    options: [
      "false\\ntrue\\nfalse\\ntrue",
      "true\\ntrue\\ntrue\\ntrue",
      "false\\ntrue\\ntrue\\ntrue",
      "false\\nfalse\\nfalse\\ntrue",
    ],
    correctIndexes: [0],
    explanation:
      "`new String(chars)` と `String.valueOf(chars)` はどちらも新しい `String` オブジェクトをヒープ上に作成するため、`s1 == s2` は `false` です。内容は同じなので `equals()` は `true` です。`s2` はヒープ上のオブジェクト、`s3` はString Poolのオブジェクトなので `s2 == s3` は `false` です。`intern()` はString Pool内の参照を返すため、`s1.intern() == s3` は `true` です。",
  },
  {
    type: "fill_in_blank",
    id: "13-fb-1",
    description:
      "Stringのメソッドを使って文字列を操作するコードを完成させてください。",
    code: `String text = "  Hello, World!  ";
// 前後の空白を除去
String trimmed = text.____();
// すべて大文字に変換
String upper = trimmed.____();
// "World"を"Java"に置換
String replaced = upper.____("WORLD", "JAVA");
System.out.println(replaced);
// 出力: HELLO, JAVA!`,
    blanks: [
      { id: "b1", acceptedAnswers: ["trim", "strip"] },
      { id: "b2", acceptedAnswers: ["toUpperCase"] },
      { id: "b3", acceptedAnswers: ["replace"] },
    ],
    explanation:
      "`trim()` または `strip()`（Java 11以降、Unicodeの空白文字にも対応）で前後の空白を除去します。`toUpperCase()` で全文字を大文字に変換します。`replace()` で特定の文字列を別の文字列に置換します。`String` は不変なので、各メソッドは新しい `String` オブジェクトを返します。",
  },
  {
    type: "fill_in_blank",
    id: "13-fb-2",
    description:
      "StringBuilderを使って効率的に文字列を構築するコードを完成させてください。",
    code: `____ sb = new ____();
for (int i = 1; i <= 5; i++) {
    sb.____(i);
    if (i < 5) {
        sb.append(", ");
    }
}
String result = sb.toString();
System.out.println(result);
// 出力: 1, 2, 3, 4, 5`,
    blanks: [
      { id: "b1", acceptedAnswers: ["StringBuilder"] },
      { id: "b2", acceptedAnswers: ["StringBuilder()"] },
      { id: "b3", acceptedAnswers: ["append"] },
    ],
    explanation:
      "ループ内で文字列を連結する場合、`String` の `+` 演算子を使うと毎回新しい `String` オブジェクトが生成されて非効率です。`StringBuilder` を使うと内部のバッファに直接追記するため、大幅にパフォーマンスが向上します。最後に `toString()` で `String` に変換します。",
  },
  {
    type: "fill_in_blank",
    id: "13-fb-3",
    description:
      "String.format()を使ったフォーマット文字列のコードを完成させてください。",
    code: `String name = "Tanaka";
int age = 30;
double height = 175.5;
String message = String.____("名前: %s, 年齢: %d歳, 身長: %.1fcm", name, age, height);
System.out.println(message);
// 出力: 名前: Tanaka, 年齢: 30歳, 身長: 175.5cm`,
    blanks: [
      { id: "b1", acceptedAnswers: ["format"] },
    ],
    explanation:
      "`String.format()` は書式指定子を使って文字列をフォーマットします。`%s` は文字列、`%d` は整数、`%f` は浮動小数点数を表します。`%.1f` は小数点以下1桁を意味します。Java 15以降では `String.formatted()` というインスタンスメソッドも利用可能です（例: `\"名前: %s\".formatted(name)`）。",
  },
  {
    type: "fill_in_blank",
    id: "13-fb-4",
    description:
      "正規表現を使った文字列操作のコードを完成させてください。数字のみを抽出します。",
    code: `String text = "abc123def456ghi789";
// 数字以外の文字をすべて除去
String digitsOnly = text.____("[^0-9]", "");
System.out.println(digitsOnly);
// 出力: 123456789

// 連続する数字で分割
String[] words = "abc123def456".____("[0-9]+");
System.out.println(words.length);
// 出力: 2`,
    blanks: [
      { id: "b1", acceptedAnswers: ["replaceAll"] },
      { id: "b2", acceptedAnswers: ["split"] },
    ],
    explanation:
      "`replaceAll()` は正規表現に一致するすべての部分を置換します。`[^0-9]` は数字以外の文字にマッチします。`split()` も正規表現を引数に取り、マッチした箇所で文字列を分割します。`[0-9]+` は1つ以上の連続する数字にマッチします。`replace()` との違いは、`replaceAll()` は正規表現を使用し、`replace()` はリテラル文字列を使用する点です。",
  },
  {
    type: "fill_in_blank",
    id: "13-fb-5",
    description:
      "StringBuilderの容量（capacity）に関するコードを完成させてください。",
    code: `StringBuilder sb1 = new StringBuilder();
System.out.println(sb1.____());    // デフォルト容量: 16

StringBuilder sb2 = new StringBuilder(50);
System.out.println(sb2.capacity());  // 指定した容量: 50

StringBuilder sb3 = new StringBuilder("Hello");
System.out.println(sb3.capacity());  // 文字列長 + 16: 21
System.out.println(sb3.____());    // 文字列の長さ: 5`,
    blanks: [
      { id: "b1", acceptedAnswers: ["capacity"] },
      { id: "b2", acceptedAnswers: ["length"] },
    ],
    explanation:
      "`StringBuilder` のデフォルトの初期容量は16文字です。`StringBuilder(int capacity)` で容量を指定できます。`StringBuilder(String str)` の場合は `文字列の長さ + 16` が初期容量になります。`capacity()` は内部バッファのサイズ、`length()` は実際の文字列の長さを返します。容量を超えると自動的に拡張されます。",
  },
  {
    type: "fill_in_blank",
    id: "13-fb-6",
    description:
      "String.join()とString.chars()を使ったコードを完成させてください。",
    code: `// 配列の要素をカンマで結合
String[] fruits = {"apple", "banana", "cherry"};
String joined = String.____(",", fruits);
System.out.println(joined);
// 出力: apple,banana,cherry

// 文字列の各文字をストリームで処理
String text = "Hello";
text.____()
    .mapToObj(c -> String.valueOf((char) c))
    .forEach(System.out::println);`,
    blanks: [
      { id: "b1", acceptedAnswers: ["join"] },
      { id: "b2", acceptedAnswers: ["chars"] },
    ],
    explanation:
      "`String.join(delimiter, elements)` は要素を区切り文字で結合した文字列を返します（Java 8以降）。`chars()` は文字列の各文字を `IntStream` として返します（Java 9以降）。各文字はUnicodeコードポイント（int）として取得されるため、`(char)` でキャストして使用します。",
  },
  {
    type: "fill_in_blank",
    id: "13-fb-7",
    description:
      "StringBuilderのreplace()とsubstring()メソッドを使ったコードを完成させてください。",
    code: `StringBuilder sb = new StringBuilder("Hello World");

// インデックス5から11を"Java"に置換
sb.____(5, 11, " Java");
System.out.println(sb);
// 出力: Hello Java

// StringBuilderからsubstringで部分文字列を取得（Stringが返る）
String sub = sb.____(6, 10);
System.out.println(sub);
// 出力: Java`,
    blanks: [
      { id: "b1", acceptedAnswers: ["replace"] },
      { id: "b2", acceptedAnswers: ["substring"] },
    ],
    explanation:
      "`StringBuilder` の `replace(start, end, str)` は指定範囲を新しい文字列で置換します。`substring(start, end)` は部分文字列を `String` として返します（`StringBuilder` 自体は変更されません）。`String` の `replace()` が全出現を置換するのに対し、`StringBuilder` の `replace()` は位置を指定する点が異なります。",
  },
  {
    type: "code_writing",
    id: "13-cw-1",
    description:
      "文字列のユーティリティメソッドを3つ作成してください。\n1. isPalindrome(String s): 回文かどうかを判定する（大文字小文字を区別しない）\n2. countOccurrences(String text, char c): 指定文字の出現回数を返す\n3. reverseWords(String sentence): 単語の順序を逆にした文字列を返す（例: \"Hello World\" → \"World Hello\"）",
    starterCode: `public class StringUtils {
    // 3つのメソッドをここに定義してください

    public static void main(String[] args) {
        System.out.println(isPalindrome("Racecar"));  // true
        System.out.println(countOccurrences("banana", 'a'));  // 3
        System.out.println(reverseWords("Hello World Java"));  // Java World Hello
    }
}`,
    expectedOutput: "true\n3\nJava World Hello",
    keywords: ["StringBuilder", "split", "toLowerCase", "charAt"],
    sampleAnswer: `public class StringUtils {
    static boolean isPalindrome(String s) {
        String lower = s.toLowerCase();
        String reversed = new StringBuilder(lower).reverse().toString();
        return lower.equals(reversed);
    }

    static int countOccurrences(String text, char c) {
        int count = 0;
        for (int i = 0; i < text.length(); i++) {
            if (text.charAt(i) == c) {
                count++;
            }
        }
        return count;
    }

    static String reverseWords(String sentence) {
        String[] words = sentence.split(" ");
        StringBuilder sb = new StringBuilder();
        for (int i = words.length - 1; i >= 0; i--) {
            sb.append(words[i]);
            if (i > 0) {
                sb.append(" ");
            }
        }
        return sb.toString();
    }

    public static void main(String[] args) {
        System.out.println(isPalindrome("Racecar"));
        System.out.println(countOccurrences("banana", 'a'));
        System.out.println(reverseWords("Hello World Java"));
    }
}`,
    explanation:
      "`isPalindrome` では `StringBuilder` の `reverse()` メソッドを使い、大文字小文字を無視するために `toLowerCase()` で統一しています。`countOccurrences` では `charAt()` で1文字ずつチェックしています。`reverseWords` では `split(\" \")` で単語に分割し、逆順で `StringBuilder` に追加しています。これらは `String` の不変性と `StringBuilder` の可変性を理解する良い例です。",
  },
  {
    type: "code_writing",
    id: "13-cw-2",
    description:
      "Java 13以降のテキストブロックを使ってHTMLテンプレートを生成するメソッドを作成してください。generateHtml(String title, String body)メソッドは、タイトルと本文を埋め込んだHTML文字列を返します。テキストブロック内でString.formatted()またはreplace()を使用してください。",
    starterCode: `public class HtmlGenerator {
    // generateHtmlメソッドをここに定義

    public static void main(String[] args) {
        String html = generateHtml("My Page", "Hello, World!");
        System.out.println(html);
    }
}`,
    expectedOutput: "<html>\n<head>\n    <title>My Page</title>\n</head>\n<body>\n    <p>Hello, World!</p>\n</body>\n</html>",
    keywords: ["\"\"\"", "formatted", "replace"],
    sampleAnswer: `public class HtmlGenerator {
    static String generateHtml(String title, String body) {
        return """
                <html>
                <head>
                    <title>%s</title>
                </head>
                <body>
                    <p>%s</p>
                </body>
                </html>
                """.formatted(title, body);
    }

    public static void main(String[] args) {
        String html = generateHtml("My Page", "Hello, World!");
        System.out.println(html);
    }
}`,
    explanation:
      "テキストブロック（`\"\"\"`）を使うとHTMLのような複数行の文字列を読みやすく記述できます。`formatted()` メソッド（Java 15以降）は `String.format()` のインスタンスメソッド版で、`%s` などの書式指定子を値に置換します。閉じの `\"\"\"` の位置が共通インデントの基準となり、出力から余分なインデントが除去されます。",
  },
  {
    type: "code_writing",
    id: "13-cw-3",
    description:
      "StringBuilderを使って、CSVフォーマットのデータを解析して整形表示するプログラムを作成してください。parseCSV(String csv)メソッドは、カンマ区切りのヘッダー行とデータ行を受け取り、各行をパイプ（|）区切りの表形式で出力してください。各フィールドは15文字の固定幅で右詰めにしてください。",
    starterCode: `public class CSVFormatter {
    // parseCSVメソッドをここに定義

    public static void main(String[] args) {
        String csv = "Name,Age,City\\nTanaka,25,Tokyo\\nSuzuki,30,Osaka\\nSato,28,Nagoya";
        System.out.println(parseCSV(csv));
    }
}`,
    expectedOutput: "           Name|            Age|           City\n         Tanaka|             25|          Tokyo\n         Suzuki|             30|          Osaka\n           Sato|             28|         Nagoya",
    keywords: ["StringBuilder", "split", "String.format", "%15s"],
    sampleAnswer: `public class CSVFormatter {
    static String parseCSV(String csv) {
        StringBuilder result = new StringBuilder();
        String[] lines = csv.split("\\n");

        for (int i = 0; i < lines.length; i++) {
            String[] fields = lines[i].split(",");
            for (int j = 0; j < fields.length; j++) {
                result.append(String.format("%15s", fields[j]));
                if (j < fields.length - 1) {
                    result.append("|");
                }
            }
            if (i < lines.length - 1) {
                result.append("\\n");
            }
        }
        return result.toString();
    }

    public static void main(String[] args) {
        String csv = "Name,Age,City\\nTanaka,25,Tokyo\\nSuzuki,30,Osaka\\nSato,28,Nagoya";
        System.out.println(parseCSV(csv));
    }
}`,
    explanation:
      "`split(\"\\\\n\")` で行に分割し、各行を `split(\",\")` でフィールドに分割します。`String.format(\"%15s\", field)` で15文字の固定幅で右詰めにフォーマットします。`StringBuilder` で効率的に文字列を構築し、最後に `toString()` で `String` に変換します。CSVの解析は実務でもよく使われるパターンです。",
  },
  {
    type: "code_writing",
    id: "13-cw-4",
    description:
      "文字列の圧縮メソッドを実装してください。compress(String s)メソッドは、連続する同じ文字をカウントして「文字+回数」の形式に圧縮します。ただし、圧縮後の文字列が元の文字列より短くならない場合は元の文字列をそのまま返してください。例: \"aabcccccaaa\" → \"a2b1c5a3\"、\"abc\" → \"abc\"",
    starterCode: `public class StringCompressor {
    // compressメソッドをここに定義

    public static void main(String[] args) {
        System.out.println(compress("aabcccccaaa"));  // a2b1c5a3
        System.out.println(compress("abc"));           // abc
        System.out.println(compress("aaa"));           // a3
    }
}`,
    expectedOutput: "a2b1c5a3\nabc\na3",
    keywords: ["StringBuilder", "charAt", "length"],
    sampleAnswer: `public class StringCompressor {
    static String compress(String s) {
        if (s == null || s.isEmpty()) return s;

        StringBuilder sb = new StringBuilder();
        int count = 1;
        for (int i = 1; i <= s.length(); i++) {
            if (i < s.length() && s.charAt(i) == s.charAt(i - 1)) {
                count++;
            } else {
                sb.append(s.charAt(i - 1));
                sb.append(count);
                count = 1;
            }
        }

        return sb.length() < s.length() ? sb.toString() : s;
    }

    public static void main(String[] args) {
        System.out.println(compress("aabcccccaaa"));
        System.out.println(compress("abc"));
        System.out.println(compress("aaa"));
    }
}`,
    explanation:
      "`charAt()` で文字を比較しながら連続する同じ文字をカウントします。`StringBuilder` で圧縮結果を効率的に構築します。最後に圧縮後の長さを元の長さと比較し、短くなった場合のみ圧縮文字列を返します。このアルゴリズムはランレングス圧縮（Run-Length Encoding）と呼ばれ、コーディング面接でもよく出題されます。",
  },
  {
    type: "code_writing",
    id: "13-cw-5",
    description:
      "Java 11以降のStringメソッドを活用した文字列処理プログラムを作成してください。analyzeText(String text)メソッドで以下の情報を出力してください。\n1. 空白行を除いた行数（lines(), isBlank()を使用）\n2. 各行を\"- \"で始まるリスト形式に整形（strip()を使用）\n3. 区切り線として\"=\"を30回繰り返した線（repeat()を使用）",
    starterCode: `public class TextAnalyzer {
    // analyzeTextメソッドをここに定義

    public static void main(String[] args) {
        String text = """
                First line

                  Second line

                Third line
                """;
        analyzeText(text);
    }
}`,
    expectedOutput: "==============================\n行数: 3\n==============================\n- First line\n- Second line\n- Third line\n==============================",
    keywords: ["lines", "isBlank", "strip", "repeat"],
    sampleAnswer: `public class TextAnalyzer {
    static void analyzeText(String text) {
        String separator = "=".repeat(30);

        // 空白行を除外して行を取得
        String[] nonBlankLines = text.lines()
            .filter(line -> !line.isBlank())
            .map(String::strip)
            .toArray(String[]::new);

        System.out.println(separator);
        System.out.println("行数: " + nonBlankLines.length);
        System.out.println(separator);

        for (String line : nonBlankLines) {
            System.out.println("- " + line);
        }

        System.out.println(separator);
    }

    public static void main(String[] args) {
        String text = """
                First line

                  Second line

                Third line
                """;
        analyzeText(text);
    }
}`,
    explanation:
      "`lines()` は文字列を行に分割した `Stream<String>` を返します。`isBlank()` は空白のみの行を判定でき、`filter()` で空白行を除外できます。`strip()` で各行の前後の空白を除去します。`repeat(n)` は文字列をn回繰り返します。これらのJava 11以降のメソッドを活用すると、テキスト処理を簡潔に記述できます。",
  },
];
