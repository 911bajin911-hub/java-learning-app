import { Chapter } from "@/types/lesson";

export const chapter13: Chapter = {
  id: 13,
  title: "文字列操作",
  phase: 2,
  description: "文字列の基本操作と応用",
  sections: [
    {
      id: "13-1",
      title: "Stringクラスの基本",
      content: `## Stringクラスの基本

Javaの \`String\` はイミュータブル（不変）なオブジェクトです。

\`\`\`java
// 文字列リテラル（String Pool に格納）
String s1 = "Hello";

// new による生成（ヒープに新しいオブジェクト）
String s2 = new String("Hello");

// 文字列は変更不可
String s3 = "Hello";
s3.toUpperCase();  // 新しい文字列を返すが、s3 自体は変わらない
System.out.println(s3);  // "Hello"

String s4 = s3.toUpperCase();
System.out.println(s4);  // "HELLO"
\`\`\`

### String Pool

文字列リテラルはString Poolで管理され、同じ内容なら同じオブジェクトが再利用されます。

\`\`\`java
String a = "Java";
String b = "Java";
System.out.println(a == b);      // true（同じ参照）
System.out.println(a.equals(b)); // true

String c = new String("Java");
System.out.println(a == c);      // false（異なるオブジェクト）
System.out.println(a.equals(c)); // true
\`\`\``
    },
    {
      id: "13-2",
      title: "Stringの主要メソッド",
      content: `## Stringの主要メソッド

\`\`\`java
String str = "Hello, Java World!";

// 長さ
str.length()             // 18

// 文字の取得
str.charAt(0)            // 'H'

// 部分文字列
str.substring(7)         // "Java World!"
str.substring(7, 11)     // "Java"

// 検索
str.indexOf("Java")      // 7
str.lastIndexOf("o")     // 14
str.contains("Java")     // true

// 変換
str.toUpperCase()        // "HELLO, JAVA WORLD!"
str.toLowerCase()        // "hello, java world!"
str.trim()               // 前後の空白除去
str.strip()              // 前後の空白除去（Unicode対応、Java 11+）

// 置換
str.replace("Java", "Python")   // "Hello, Python World!"
str.replaceAll("\\\\w+", "*")    // 正規表現で置換

// 分割
"a,b,c".split(",")      // ["a", "b", "c"]

// 結合（Java 8+）
String.join("-", "a", "b", "c")  // "a-b-c"

// 判定
str.startsWith("Hello")  // true
str.endsWith("!")         // true
str.isEmpty()             // false
str.isBlank()             // false（Java 11+）
\`\`\``
    },
    {
      id: "13-3",
      title: "StringBuilderとStringBuffer",
      content: `## StringBuilder と StringBuffer

文字列を頻繁に変更する場合は \`StringBuilder\` を使います。

### StringBuilder

\`\`\`java
StringBuilder sb = new StringBuilder("Hello");

sb.append(" World");     // "Hello World"
sb.insert(5, ",");       // "Hello, World"
sb.delete(5, 6);         // "Hello World"
sb.replace(6, 11, "Java"); // "Hello Java"
sb.reverse();            // "avaJ olleH"

String result = sb.toString();
\`\`\`

### String vs StringBuilder の性能差

\`\`\`java
// 遅い（毎回新しい String オブジェクトを生成）
String s = "";
for (int i = 0; i < 10000; i++) {
    s += i;  // 非常に遅い
}

// 速い（内部バッファを再利用）
StringBuilder sb = new StringBuilder();
for (int i = 0; i < 10000; i++) {
    sb.append(i);  // 高速
}
String result = sb.toString();
\`\`\`

### StringBuilder vs StringBuffer

| | StringBuilder | StringBuffer |
|---|---|---|
| スレッドセーフ | × | ○（synchronized） |
| 速度 | 速い | やや遅い |
| 推奨場面 | シングルスレッド | マルチスレッド |`
    },
    {
      id: "13-4",
      title: "文字列の比較",
      content: `## 文字列の比較

### == と equals の違い

\`\`\`java
String s1 = "Java";
String s2 = "Java";
String s3 = new String("Java");

// == は参照比較
System.out.println(s1 == s2);       // true（同じ String Pool オブジェクト）
System.out.println(s1 == s3);       // false（異なるオブジェクト）

// equals は内容比較
System.out.println(s1.equals(s3));  // true
\`\`\`

### 便利な比較メソッド

\`\`\`java
// 大文字小文字を無視した比較
"Java".equalsIgnoreCase("java")  // true

// 辞書順比較
"apple".compareTo("banana")      // 負の値（apple < banana）
"banana".compareTo("apple")      // 正の値
"apple".compareTo("apple")       // 0

// null安全な比較（NullPointerException を避ける）
String input = null;
// input.equals("test");          // NullPointerException!
"test".equals(input);             // false（安全）
\`\`\`

> **試験ポイント**: 文字列の内容比較には必ず \`equals()\` を使いましょう。\`==\` は参照の比較です。`
    },
    {
      id: "13-5",
      title: "テキストブロック",
      content: `## テキストブロック（Java 13+）

複数行の文字列を見やすく記述できます。

\`\`\`java
// 従来の方法
String html = "<html>\\n" +
              "    <body>\\n" +
              "        <p>Hello</p>\\n" +
              "    </body>\\n" +
              "</html>";

// テキストブロック
String htmlBlock = """
        <html>
            <body>
                <p>Hello</p>
            </body>
        </html>
        """;
\`\`\`

### インデントの制御

テキストブロックの閉じ \`"""\` の位置がベースラインのインデントを決定します。

\`\`\`java
String s1 = """
    Hello
    World
    """;
// "Hello\\nWorld\\n"（先頭4スペースが除去される）

String s2 = """
        Hello
        World
""";
// "        Hello\\n        World\\n"（インデントが保持される）
\`\`\`

### エスケープシーケンス

\`\`\`java
// 行末の \\s はスペースを保持
String text = """
    行1  \\s
    行2  \\s
    """;

// 行末の \\ は改行を抑制
String oneLine = """
    Hello \\
    World""";
// "Hello World"
\`\`\`

### formatted メソッド

\`\`\`java
String json = """
    {
        "name": "%s",
        "age": %d
    }
    """.formatted("太郎", 25);
\`\`\``
    }
  ]
};
