import { Exercise } from "@/types/exercise";

export const chapter7Exercises: Exercise[] = [
  {
    type: "multiple_choice",
    id: "7-mc-1",
    question:
      "次のコードの出力結果は何ですか？\n```java\npublic class Test {\n    static void change(int x) {\n        x = 100;\n    }\n    public static void main(String[] args) {\n        int a = 10;\n        change(a);\n        System.out.println(a);\n    }\n}\n```",
    options: ["100", "10", "0", "コンパイルエラー"],
    correctIndexes: [1],
    explanation:
      "Javaのプリミティブ型は**値渡し**です。`change(a)` を呼び出すとき、`a` の値のコピーが仮引数 `x` に渡されます。メソッド内で `x` を変更しても、元の `a` には影響しません。これはJavaの重要な仕様で、Oracle認定試験でも頻出です。",
  },
  {
    type: "multiple_choice",
    id: "7-mc-2",
    question:
      "次のコードの出力結果は何ですか？\n```java\npublic class Test {\n    static void change(int[] arr) {\n        arr[0] = 100;\n    }\n    public static void main(String[] args) {\n        int[] nums = {1, 2, 3};\n        change(nums);\n        System.out.println(nums[0]);\n    }\n}\n```",
    options: ["1", "100", "0", "NullPointerException"],
    correctIndexes: [1],
    explanation:
      "配列は参照型です。メソッドに渡されるのは参照のコピーですが、同じ配列オブジェクトを指しています。そのため `arr[0] = 100` は元の配列の要素を変更します。ただし、仮引数に新しい配列を代入（`arr = new int[]{...}`）しても元の参照には影響しません。",
  },
  {
    type: "multiple_choice",
    id: "7-mc-3",
    question:
      "メソッドのオーバーロードについて正しい記述はどれですか？（すべて選択）",
    options: [
      "同じ名前で引数の型が異なるメソッドを定義できる",
      "同じ名前で引数の数が異なるメソッドを定義できる",
      "戻り値の型だけが異なるメソッドはオーバーロードできない",
      "同じ名前で引数の順序が異なるメソッドを定義できる",
    ],
    correctIndexes: [0, 1, 2, 3],
    explanation:
      "メソッドのオーバーロードは、メソッド名が同じで**引数リスト（シグネチャ）**が異なる場合に成立します。引数の型、数、順序が異なれば可能です。**戻り値の型だけ**が異なる場合はコンパイルエラーです。シグネチャに戻り値の型は含まれません。",
  },
  {
    type: "multiple_choice",
    id: "7-mc-4",
    question:
      "次のコードの出力結果は何ですか？\n```java\npublic class Test {\n    static void print(int... nums) {\n        System.out.print(nums.length);\n    }\n    public static void main(String[] args) {\n        print();\n        print(1);\n        print(1, 2, 3);\n    }\n}\n```",
    options: ["013", "コンパイルエラー", "NullPointerException", "123"],
    correctIndexes: [0],
    explanation:
      "可変長引数（varargs）は `型... 変数名` の構文で定義し、0個以上の引数を受け取れます。内部では配列として扱われます。`print()` は長さ0の配列、`print(1)` は長さ1、`print(1, 2, 3)` は長さ3の配列になるため、\"013\" が出力されます。",
  },
  {
    type: "multiple_choice",
    id: "7-mc-5",
    question:
      "可変長引数について正しい記述はどれですか？",
    options: [
      "メソッドの引数リストの任意の位置に配置できる",
      "1つのメソッドに複数の可変長引数を定義できる",
      "可変長引数はメソッドの引数リストの最後に1つだけ配置できる",
      "可変長引数にnullを渡すことはできない",
    ],
    correctIndexes: [2],
    explanation:
      "可変長引数は必ずメソッドの引数リストの**最後に1つだけ**配置できます。`void method(int a, String... s)` は正しいですが、`void method(String... s, int a)` や `void method(int... a, String... s)` はコンパイルエラーです。",
  },
  {
    type: "multiple_choice",
    id: "7-mc-6",
    question:
      "次のコードの出力結果は何ですか？\n```java\npublic class Test {\n    static int count = 0;\n    static void increment() {\n        count++;\n        if (count < 3) {\n            increment();\n        }\n    }\n    public static void main(String[] args) {\n        increment();\n        System.out.println(count);\n    }\n}\n```",
    options: ["1", "2", "3", "StackOverflowError"],
    correctIndexes: [2],
    explanation:
      "再帰呼び出しのたびに `count` がインクリメントされます。1回目: count=1（1<3なので再帰）、2回目: count=2（2<3なので再帰）、3回目: count=3（3<3は偽なので再帰しない）。最終的に `count` は3になります。staticフィールドはメソッド呼び出しをまたいで共有される点に注意です。",
  },
  {
    type: "multiple_choice",
    id: "7-mc-7",
    question:
      "次のコードについて正しいものはどれですか？\n```java\npublic class Test {\n    static void method(int a, double b) {\n        System.out.println(\"int, double\");\n    }\n    static void method(double a, int b) {\n        System.out.println(\"double, int\");\n    }\n    public static void main(String[] args) {\n        method(1, 1);\n    }\n}\n```",
    options: [
      "\"int, double\" が出力される",
      "\"double, int\" が出力される",
      "コンパイルエラー（あいまいなメソッド呼び出し）",
      "実行時エラーが発生する",
    ],
    correctIndexes: [2],
    explanation:
      "`method(1, 1)` を呼び出すとき、int→doubleの暗黙的型変換により、両方のメソッドが候補になります。コンパイラはどちらが「より特定的」か判断できないため、あいまいな呼び出しとしてコンパイルエラーになります。Oracle認定試験でもオーバーロード解決のあいまいさは重要なテーマです。",
  },
  {
    type: "multiple_choice",
    id: "7-mc-8",
    question:
      "次のコードの出力結果は何ですか？\n```java\npublic class Test {\n    static void method(long x) {\n        System.out.println(\"long\");\n    }\n    static void method(Integer x) {\n        System.out.println(\"Integer\");\n    }\n    public static void main(String[] args) {\n        method(5);\n    }\n}\n```",
    options: ["long", "Integer", "コンパイルエラー", "int"],
    correctIndexes: [0],
    explanation:
      "Javaのオーバーロード解決では、**拡大変換（widening）が自動ボクシング（autoboxing）より優先**されます。int→longは拡大変換、int→Integerは自動ボクシングです。そのため `method(long x)` が選択され、\"long\" が出力されます。解決の優先順位は：完全一致 > 拡大変換 > 自動ボクシング > 可変長引数です。",
  },
  {
    type: "multiple_choice",
    id: "7-mc-9",
    question:
      "次のメソッド定義のうち、コンパイルエラーになるものはどれですか？",
    options: [
      "public static void test(int a, int b) { }",
      "public static int test() { return 0; }",
      "public static void test(int... a, int b) { }",
      "public static void test(int a, int... b) { }",
    ],
    correctIndexes: [2],
    explanation:
      "可変長引数は引数リストの**最後**に配置しなければなりません。選択肢3の `int... a, int b` は可変長引数が最後でないためコンパイルエラーです。選択肢4の `int a, int... b` は正しい配置です。選択肢1と2は通常のメソッド定義で問題ありません。",
  },
  {
    type: "multiple_choice",
    id: "7-mc-10",
    question:
      "次のコードの出力結果は何ですか？\n```java\npublic class Test {\n    static String process(String s) {\n        s = s + \" World\";\n        return s;\n    }\n    public static void main(String[] args) {\n        String str = \"Hello\";\n        process(str);\n        System.out.println(str);\n    }\n}\n```",
    options: ["Hello World", "Hello", "null", "コンパイルエラー"],
    correctIndexes: [1],
    explanation:
      "Stringは参照型ですが**不変（immutable）**です。`process` メソッド内で `s = s + \" World\"` は新しいStringオブジェクトを作成し、ローカル変数 `s` がそれを指すようになりますが、呼び出し元の `str` には影響しません。さらに、戻り値を使っていないため元の \"Hello\" が出力されます。",
  },
  {
    type: "multiple_choice",
    id: "7-mc-11",
    question:
      "次のコードの出力結果は何ですか？\n```java\npublic class Test {\n    static int fib(int n) {\n        if (n <= 1) return n;\n        return fib(n - 1) + fib(n - 2);\n    }\n    public static void main(String[] args) {\n        System.out.println(fib(6));\n    }\n}\n```",
    options: ["5", "8", "13", "6"],
    correctIndexes: [1],
    explanation:
      "フィボナッチ数列は再帰の典型例です。fib(0)=0, fib(1)=1, fib(2)=1, fib(3)=2, fib(4)=3, fib(5)=5, fib(6)=8 となります。再帰的に計算すると指数的な時間がかかるため、実用的にはメモ化やループによる実装が推奨されます。",
  },
  {
    type: "multiple_choice",
    id: "7-mc-12",
    question:
      "staticメソッドについて正しい記述はどれですか？（すべて選択）",
    options: [
      "staticメソッド内でthisキーワードを使用できない",
      "staticメソッドからインスタンスメソッドを直接呼び出せない",
      "staticメソッドはインスタンスを生成しなくても呼び出せる",
      "staticメソッドはオーバーライドできる",
    ],
    correctIndexes: [0, 1, 2],
    explanation:
      "staticメソッドはクラスに属するため、`this` キーワードは使えず、インスタンスメンバーに直接アクセスできません。インスタンスなしで `クラス名.メソッド名()` で呼び出せます。staticメソッドはオーバーライドではなく**隠蔽（ハイディング）**となり、ポリモーフィズムは適用されません。",
  },
  {
    type: "multiple_choice",
    id: "7-mc-13",
    question:
      "次のコードの出力結果は何ですか？\n```java\npublic class Test {\n    static void method(Object o) {\n        System.out.print(\"Object \");\n    }\n    static void method(String s) {\n        System.out.print(\"String \");\n    }\n    static void method(int i) {\n        System.out.print(\"int \");\n    }\n    public static void main(String[] args) {\n        method(\"hello\");\n        method(null);\n        method(42);\n    }\n}\n```",
    options: [
      "String String int ",
      "Object String int ",
      "String Object int ",
      "コンパイルエラー",
    ],
    correctIndexes: [0],
    explanation:
      "オーバーロード解決では最も特定的な型が選ばれます。\"hello\" はStringなので `method(String)` が呼ばれます。`null` はStringにもObjectにも代入可能ですが、StringはObjectのサブクラスなので、より特定的な `method(String)` が選ばれます。42はint型なので `method(int)` が呼ばれます。",
  },
  {
    type: "fill_in_blank",
    id: "7-fb-1",
    description:
      "再帰メソッドを使って階乗（n!）を計算するコードを完成させてください。",
    code: `public static int factorial(int n) {
    if (n <= 1) {
        return ____;
    }
    return n * ____(n - 1);
}`,
    blanks: [
      { id: "b1", acceptedAnswers: ["1"] },
      { id: "b2", acceptedAnswers: ["factorial"] },
    ],
    explanation:
      "再帰メソッドは自分自身を呼び出すメソッドです。階乗の計算では、基底条件（`n <= 1` のとき 1 を返す）と再帰呼び出し（`n * factorial(n - 1)`）が必要です。基底条件がないと無限再帰（StackOverflowError）になります。",
  },
  {
    type: "fill_in_blank",
    id: "7-fb-2",
    description:
      "staticメソッドの呼び出しを完成させてください。",
    code: `public class MathUtil {
    public static int add(int a, int b) {
        return a + b;
    }
}

// 別のクラスから呼び出す
int result = ____.____(3, 5);`,
    blanks: [
      { id: "b1", acceptedAnswers: ["MathUtil"] },
      { id: "b2", acceptedAnswers: ["add"] },
    ],
    explanation:
      "staticメソッドは `クラス名.メソッド名(引数)` の形式で呼び出します。インスタンスを生成する必要がありません。`Math.abs()`, `Arrays.sort()`, `Integer.parseInt()` などJava標準ライブラリにも多くのstaticメソッドがあります。",
  },
  {
    type: "fill_in_blank",
    id: "7-fb-3",
    description:
      "メソッドのオーバーロードとして正しいシグネチャを完成させてください。最初のメソッドが `int add(int a, int b)` として定義されています。",
    code: `public static int add(int a, int b) {
    return a + b;
}

public static ____ add(____ a, ____ b) {
    return a + b;
}`,
    blanks: [
      { id: "b1", acceptedAnswers: ["double"] },
      { id: "b2", acceptedAnswers: ["double"] },
      { id: "b3", acceptedAnswers: ["double"] },
    ],
    explanation:
      "オーバーロードは引数の型や数が異なるメソッドを同名で定義することです。`int add(int, int)` に対して `double add(double, double)` は引数の型が異なるため有効なオーバーロードです。戻り値の型は自由に変更できますが、戻り値だけ変えてもオーバーロードにはなりません。",
  },
  {
    type: "fill_in_blank",
    id: "7-fb-4",
    description:
      "可変長引数を使ってメソッドを定義し、拡張for文で全要素を出力するコードを完成させてください。",
    code: `public static void printAll(____... values) {
    for (String v ____ values) {
        System.out.println(v);
    }
}`,
    blanks: [
      { id: "b1", acceptedAnswers: ["String"] },
      { id: "b2", acceptedAnswers: [":"] },
    ],
    explanation:
      "可変長引数 `String... values` は内部で `String[]` 配列として扱われます。拡張for文（for-each文）は `for (型 変数 : 配列/コレクション)` の構文で、コロン `:` を使って全要素を順に処理します。可変長引数と拡張for文の組み合わせは非常に実用的なパターンです。",
  },
  {
    type: "fill_in_blank",
    id: "7-fb-5",
    description:
      "メソッドの戻り値を使って、mainメソッドから結果を受け取るコードを完成させてください。",
    code: `public static ____ multiply(int a, int b) {
    return a * b;
}

public static void main(String[] args) {
    int result = ____( 3, 4);
    System.out.println(result);
}`,
    blanks: [
      { id: "b1", acceptedAnswers: ["int"] },
      { id: "b2", acceptedAnswers: ["multiply"] },
    ],
    explanation:
      "戻り値のあるメソッドは、宣言時に戻り値の型を指定し、`return` 文で値を返します。呼び出し元では戻り値を変数に代入して使用できます。戻り値の型は `return` で返す値と互換性がなければなりません。`int multiply(int, int)` は int 型の値を返します。",
  },
  {
    type: "fill_in_blank",
    id: "7-fb-6",
    description:
      "再帰を使って文字列を逆順にするメソッドを完成させてください。",
    code: `public static String reverse(String s) {
    if (s.____() <= 1) {
        return s;
    }
    return reverse(s.____(1)) + s.charAt(0);
}`,
    blanks: [
      { id: "b1", acceptedAnswers: ["length"] },
      { id: "b2", acceptedAnswers: ["substring"] },
    ],
    explanation:
      "再帰的に文字列を逆順にするアルゴリズムです。基底条件は文字列の長さが1以下の場合にそのまま返すことです。再帰では `substring(1)` で先頭文字を除いた部分文字列を逆順にし、先頭文字 `charAt(0)` を末尾に付加します。例: reverse(\"abc\") → reverse(\"bc\") + 'a' → (reverse(\"c\") + 'b') + 'a' → \"cba\"",
  },
  {
    type: "fill_in_blank",
    id: "7-fb-7",
    description:
      "メソッド内でローカル変数を宣言し、条件分岐で値を設定して返すコードを完成させてください。ローカル変数は使用前に必ず初期化が必要です。",
    code: `public static String getGrade(int score) {
    ____ grade;
    if (score >= 80) {
        grade = "A";
    } else if (score >= 60) {
        grade = "B";
    } ____ {
        grade = "C";
    }
    return grade;
}`,
    blanks: [
      { id: "b1", acceptedAnswers: ["String"] },
      { id: "b2", acceptedAnswers: ["else"] },
    ],
    explanation:
      "ローカル変数はインスタンスフィールドとは異なり、デフォルト値で自動初期化されません。すべての分岐パスで確実に値が代入されない場合、コンパイルエラーになります。ここでは `else` を使うことですべてのケースをカバーし、`grade` が必ず初期化されることを保証しています。",
  },
  {
    type: "code_writing",
    id: "7-cw-1",
    description:
      "以下の仕様を持つメソッドを定義してください。\n1. メソッド名: isPalindrome\n2. 引数: String型の文字列\n3. 戻り値: boolean型（回文ならtrue、そうでなければfalse）\n4. 回文とは前から読んでも後ろから読んでも同じ文字列\n5. mainメソッドで \"racecar\" と \"hello\" を判定して結果を出力",
    starterCode: `public class Palindrome {
    // ここにisPalindromeメソッドを書いてください

    public static void main(String[] args) {
        System.out.println(isPalindrome("racecar"));
        System.out.println(isPalindrome("hello"));
    }
}`,
    expectedOutput: "true\nfalse",
    keywords: ["static", "boolean", "charAt", "length"],
    sampleAnswer: `public class Palindrome {
    public static boolean isPalindrome(String str) {
        int left = 0;
        int right = str.length() - 1;
        while (left < right) {
            if (str.charAt(left) != str.charAt(right)) {
                return false;
            }
            left++;
            right--;
        }
        return true;
    }

    public static void main(String[] args) {
        System.out.println(isPalindrome("racecar"));
        System.out.println(isPalindrome("hello"));
    }
}`,
    explanation:
      "回文判定は、文字列の先頭と末尾から中央に向かって文字を比較するアルゴリズムが効率的です。`charAt()` でインデックスの文字を取得し、不一致があればすぐに false を返します。mainメソッドから呼ぶため `static` 修飾子が必要です。",
  },
  {
    type: "code_writing",
    id: "7-cw-2",
    description:
      "可変長引数を使って、任意の数のint値の平均を計算するメソッドを書いてください。\n1. メソッド名: average\n2. 引数: 可変長引数（int... numbers）\n3. 戻り値: double型（平均値）\n4. 引数が0個の場合は0.0を返す\n5. mainメソッドで average(10, 20, 30) と average(5, 15) を出力",
    starterCode: `public class Average {
    // ここにaverageメソッドを書いてください

    public static void main(String[] args) {
        System.out.println(average(10, 20, 30));
        System.out.println(average(5, 15));
    }
}`,
    expectedOutput: "20.0\n10.0",
    keywords: ["static", "double", "int...", "length"],
    sampleAnswer: `public class Average {
    public static double average(int... numbers) {
        if (numbers.length == 0) {
            return 0.0;
        }
        int sum = 0;
        for (int num : numbers) {
            sum += num;
        }
        return (double) sum / numbers.length;
    }

    public static void main(String[] args) {
        System.out.println(average(10, 20, 30));
        System.out.println(average(5, 15));
    }
}`,
    explanation:
      "可変長引数 `int... numbers` は内部で配列として扱われます。拡張for文で全要素を合計し、`(double) sum / numbers.length` でdouble型にキャストしてから割ることで小数点以下も正確に計算できます。キャストなしでは整数同士の除算で小数部が失われます。",
  },
  {
    type: "code_writing",
    id: "7-cw-3",
    description:
      "メソッドのオーバーロードを活用したCalculatorクラスを作成してください。\n1. addメソッドを3種類オーバーロードする\n   - add(int a, int b): int型の2数の和を返す\n   - add(double a, double b): double型の2数の和を返す\n   - add(int a, int b, int c): int型の3数の和を返す\n2. mainメソッドで各メソッドを呼び出して結果を出力",
    starterCode: `public class Calculator {
    // ここにオーバーロードされたaddメソッドを書いてください

    public static void main(String[] args) {
        System.out.println(add(3, 5));
        System.out.println(add(1.5, 2.5));
        System.out.println(add(1, 2, 3));
    }
}`,
    expectedOutput: "8\n4.0\n6",
    keywords: ["static", "int", "double", "return"],
    sampleAnswer: `public class Calculator {
    public static int add(int a, int b) {
        return a + b;
    }

    public static double add(double a, double b) {
        return a + b;
    }

    public static int add(int a, int b, int c) {
        return a + b + c;
    }

    public static void main(String[] args) {
        System.out.println(add(3, 5));
        System.out.println(add(1.5, 2.5));
        System.out.println(add(1, 2, 3));
    }
}`,
    explanation:
      "メソッドのオーバーロードにより、同じメソッド名で異なる引数パターンに対応できます。コンパイラは呼び出し時の引数の型と数からどのメソッドを呼ぶか自動的に決定します。`add(3, 5)` はint版、`add(1.5, 2.5)` はdouble版、`add(1, 2, 3)` は3引数版が呼ばれます。",
  },
  {
    type: "code_writing",
    id: "7-cw-4",
    description:
      "再帰を使って二分探索を行うメソッドを作成してください。\n1. メソッド名: binarySearch\n2. 引数: int[] array, int target, int low, int high\n3. 戻り値: int型（見つかった場合はインデックス、見つからない場合は-1）\n4. ソート済み配列 {2, 5, 8, 12, 16, 23, 38, 56, 72, 91} に対して、23を検索して結果を出力\n5. 存在しない値50も検索して結果を出力",
    starterCode: `public class BinarySearch {
    // ここにbinarySearchメソッドを書いてください

    public static void main(String[] args) {
        int[] arr = {2, 5, 8, 12, 16, 23, 38, 56, 72, 91};
        System.out.println(binarySearch(arr, 23, 0, arr.length - 1));
        System.out.println(binarySearch(arr, 50, 0, arr.length - 1));
    }
}`,
    expectedOutput: "5\n-1",
    keywords: ["static", "int", "return", "if"],
    sampleAnswer: `public class BinarySearch {
    public static int binarySearch(int[] array, int target, int low, int high) {
        if (low > high) {
            return -1;
        }
        int mid = (low + high) / 2;
        if (array[mid] == target) {
            return mid;
        } else if (array[mid] < target) {
            return binarySearch(array, target, mid + 1, high);
        } else {
            return binarySearch(array, target, low, mid - 1);
        }
    }

    public static void main(String[] args) {
        int[] arr = {2, 5, 8, 12, 16, 23, 38, 56, 72, 91};
        System.out.println(binarySearch(arr, 23, 0, arr.length - 1));
        System.out.println(binarySearch(arr, 50, 0, arr.length - 1));
    }
}`,
    explanation:
      "二分探索は再帰の実用的な応用例です。配列の中央要素と目標値を比較し、中央より大きければ右半分、小さければ左半分を再帰的に探索します。基底条件は `low > high`（探索範囲がなくなった）です。計算量はO(log n)で、線形探索O(n)より効率的です。",
  },
  {
    type: "code_writing",
    id: "7-cw-5",
    description:
      "以下の仕様を持つStringUtilクラスを作成してください。\n1. countChar(String str, char c): 文字列内の指定文字の出現回数を返す\n2. repeat(String str, int times): 文字列をtimes回繰り返した新しい文字列を返す（timesが0以下の場合は空文字列）\n3. truncate(String str, int maxLength): 文字列がmaxLengthを超える場合、maxLength文字に切り詰めて末尾に\"...\"を追加して返す。超えない場合はそのまま返す\n4. すべてstaticメソッドとする\n5. mainメソッドで各メソッドのテストを行う",
    starterCode: `public class StringUtil {
    // ここにメソッドを書いてください

    public static void main(String[] args) {
        System.out.println(countChar("programming", 'g'));
        System.out.println(repeat("abc", 3));
        System.out.println(truncate("Hello, World!", 5));
        System.out.println(truncate("Hi", 5));
    }
}`,
    expectedOutput: "2\nabcabcabc\nHello...\nHi",
    keywords: ["static", "String", "charAt", "length", "substring"],
    sampleAnswer: `public class StringUtil {
    public static int countChar(String str, char c) {
        int count = 0;
        for (int i = 0; i < str.length(); i++) {
            if (str.charAt(i) == c) {
                count++;
            }
        }
        return count;
    }

    public static String repeat(String str, int times) {
        if (times <= 0) {
            return "";
        }
        String result = "";
        for (int i = 0; i < times; i++) {
            result += str;
        }
        return result;
    }

    public static String truncate(String str, int maxLength) {
        if (str.length() > maxLength) {
            return str.substring(0, maxLength) + "...";
        }
        return str;
    }

    public static void main(String[] args) {
        System.out.println(countChar("programming", 'g'));
        System.out.println(repeat("abc", 3));
        System.out.println(truncate("Hello, World!", 5));
        System.out.println(truncate("Hi", 5));
    }
}`,
    explanation:
      "ユーティリティクラスは関連するstaticメソッドを集めたクラスです。各メソッドは独立した機能を提供し、インスタンス化せずに使用できます。`countChar` はループと条件で文字を数え、`repeat` は文字列の連結を繰り返し、`truncate` は `substring` で切り詰めます。実際の開発では `StringBuilder` を使う方が効率的です。",
  },
];
