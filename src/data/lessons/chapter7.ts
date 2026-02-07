import { Chapter } from "@/types/lesson";

export const chapter7: Chapter = {
  id: 7,
  title: "メソッド",
  phase: 1,
  description: "処理をまとめて再利用する",
  sections: [
    {
      id: "7-1",
      title: "メソッドの定義と呼び出し",
      content: `## メソッドの定義と呼び出し

メソッドは特定の処理をまとめた再利用可能なコードブロックです。

### メソッドの構文

\`\`\`java
アクセス修飾子 戻り値の型 メソッド名(パラメータリスト) {
    // 処理
    return 戻り値;  // void の場合は不要
}
\`\`\`

### 基本的なメソッド

\`\`\`java
public class Calculator {
    // 2つの整数を足すメソッド
    static int add(int a, int b) {
        return a + b;
    }

    // 挨拶を表示するメソッド（戻り値なし）
    static void greet(String name) {
        System.out.println("Hello, " + name + "!");
    }

    public static void main(String[] args) {
        int result = add(3, 5);
        System.out.println(result);  // 8
        greet("Java");  // Hello, Java!
    }
}
\`\`\`

### 引数の値渡し

Javaではメソッドの引数は**値渡し（pass by value）**です。

\`\`\`java
static void change(int x) {
    x = 100;  // ローカルコピーを変更
}

public static void main(String[] args) {
    int num = 10;
    change(num);
    System.out.println(num);  // 10（変わらない）
}
\`\`\`

> **注意**: 参照型の場合、参照の値（アドレス）がコピーされるため、オブジェクトの状態は変更可能です。`
    },
    {
      id: "7-2",
      title: "メソッドのオーバーロード",
      content: `## メソッドのオーバーロード

同じ名前で引数の型や数が異なるメソッドを定義することをオーバーロードと呼びます。

\`\`\`java
public class MathUtil {
    // int 版
    static int add(int a, int b) {
        return a + b;
    }

    // double 版
    static double add(double a, double b) {
        return a + b;
    }

    // 3引数版
    static int add(int a, int b, int c) {
        return a + b + c;
    }

    public static void main(String[] args) {
        System.out.println(add(1, 2));       // 3 (int版)
        System.out.println(add(1.5, 2.5));   // 4.0 (double版)
        System.out.println(add(1, 2, 3));    // 6 (3引数版)
    }
}
\`\`\`

### オーバーロードのルール

- **引数の型、数、順序** のいずれかが異なる必要がある
- **戻り値の型だけ** が異なるのはオーバーロードにならない（コンパイルエラー）
- **引数名だけ** が異なるのもオーバーロードにならない

\`\`\`java
// コンパイルエラー: 引数リストが同じ
// static double add(int a, int b) { return a + b; }
\`\`\``
    },
    {
      id: "7-3",
      title: "可変長引数",
      content: `## 可変長引数（Varargs）

メソッドに任意の数の引数を渡せる機能です。

\`\`\`java
static int sum(int... numbers) {
    int total = 0;
    for (int n : numbers) {
        total += n;
    }
    return total;
}

public static void main(String[] args) {
    System.out.println(sum());          // 0
    System.out.println(sum(1));         // 1
    System.out.println(sum(1, 2, 3));   // 6
    System.out.println(sum(1, 2, 3, 4, 5));  // 15
}
\`\`\`

### 可変長引数のルール

1. メソッドに可変長引数は**1つだけ**
2. 可変長引数は**最後のパラメータ**でなければならない
3. 内部的には**配列**として扱われる

\`\`\`java
// OK: 通常引数の後に可変長引数
static void print(String label, int... values) {
    System.out.print(label + ": ");
    for (int v : values) {
        System.out.print(v + " ");
    }
    System.out.println();
}

// コンパイルエラー: 可変長引数が最後でない
// static void bad(int... values, String label) { }
\`\`\``
    },
    {
      id: "7-4",
      title: "staticメソッド",
      content: `## staticメソッド

\`static\` メソッドはクラスに属し、インスタンスを生成せずに呼び出せます。

\`\`\`java
public class MathHelper {
    // staticメソッド
    static double circleArea(double radius) {
        return Math.PI * radius * radius;
    }

    // インスタンスメソッド
    String getInfo() {
        return "MathHelper instance";
    }

    public static void main(String[] args) {
        // staticメソッドはクラス名で呼び出し
        double area = MathHelper.circleArea(5.0);
        System.out.println(area);

        // インスタンスメソッドはオブジェクトが必要
        MathHelper helper = new MathHelper();
        System.out.println(helper.getInfo());
    }
}
\`\`\`

### staticメソッドの制約

\`\`\`java
public class Example {
    int instanceVar = 10;
    static int staticVar = 20;

    static void staticMethod() {
        System.out.println(staticVar);     // OK
        // System.out.println(instanceVar); // コンパイルエラー
        // instanceMethod();                // コンパイルエラー
    }

    void instanceMethod() {
        System.out.println(instanceVar);   // OK
        System.out.println(staticVar);     // OK
        staticMethod();                     // OK
    }
}
\`\`\`

- staticメソッドからインスタンス変数・メソッドに直接アクセスできない
- インスタンスメソッドからstaticメンバにはアクセス可能`
    },
    {
      id: "7-5",
      title: "再帰メソッド",
      content: `## 再帰メソッド

メソッドが自分自身を呼び出す手法を再帰（recursion）と呼びます。

### 階乗の計算

\`\`\`java
static long factorial(int n) {
    if (n <= 1) return 1;          // 基底条件
    return n * factorial(n - 1);   // 再帰呼び出し
}

public static void main(String[] args) {
    System.out.println(factorial(5));  // 120
    // 5 * 4 * 3 * 2 * 1 = 120
}
\`\`\`

### フィボナッチ数列

\`\`\`java
static int fibonacci(int n) {
    if (n <= 0) return 0;
    if (n == 1) return 1;
    return fibonacci(n - 1) + fibonacci(n - 2);
}

public static void main(String[] args) {
    for (int i = 0; i < 10; i++) {
        System.out.print(fibonacci(i) + " ");
    }
    // 0 1 1 2 3 5 8 13 21 34
}
\`\`\`

### 再帰の注意点

- 必ず**基底条件**（終了条件）を設定すること
- 基底条件がないと \`StackOverflowError\` が発生する
- 深い再帰はスタックを大量に消費するため、ループで書き換えられる場合はループを検討

\`\`\`java
// ループ版の階乗（再帰より効率的）
static long factorialLoop(int n) {
    long result = 1;
    for (int i = 2; i <= n; i++) {
        result *= i;
    }
    return result;
}
\`\`\``
    }
  ]
};
