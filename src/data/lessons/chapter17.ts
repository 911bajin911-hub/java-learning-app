import { Chapter } from "@/types/lesson";

export const chapter17: Chapter = {
  id: 17,
  title: "ラムダ式",
  phase: 2,
  description: "関数型プログラミングの基礎",
  sections: [
    {
      id: "17-1",
      title: "関数型インターフェース",
      content: `## 関数型インターフェース

抽象メソッドを1つだけ持つインターフェースを関数型インターフェースと呼びます。

\`\`\`java
@FunctionalInterface
interface Greeting {
    void sayHello(String name);
}

// 匿名クラスで実装
Greeting g1 = new Greeting() {
    @Override
    public void sayHello(String name) {
        System.out.println("Hello, " + name);
    }
};

// ラムダ式で実装（同じ意味）
Greeting g2 = name -> System.out.println("Hello, " + name);

g2.sayHello("Java");  // Hello, Java
\`\`\`

\`@FunctionalInterface\` アノテーションを付けると、抽象メソッドが1つでない場合にコンパイルエラーになります。`
    },
    {
      id: "17-2",
      title: "ラムダ式の基本構文",
      content: `## ラムダ式の基本構文

\`\`\`java
// 完全な形
(パラメータ) -> { 処理; return 値; }

// 省略形
パラメータ -> 式
\`\`\`

### 様々な省略パターン

\`\`\`java
// 引数なし
Runnable r = () -> System.out.println("Run!");

// 引数1つ（括弧省略可）
Function<String, Integer> len = s -> s.length();

// 引数2つ
BinaryOperator<Integer> add = (a, b) -> a + b;

// 複数行の処理
BiFunction<Integer, Integer, Integer> max = (a, b) -> {
    if (a >= b) {
        return a;
    }
    return b;
};
\`\`\`

### 変数キャプチャ

ラムダ式は外側のローカル変数を参照できますが、その変数は実質的にfinalでなければなりません。

\`\`\`java
String prefix = "Hello";
// prefix = "Hi";  // これがあるとコンパイルエラー
Greeting g = name -> System.out.println(prefix + ", " + name);
\`\`\``
    },
    {
      id: "17-3",
      title: "標準関数型インターフェース",
      content: `## 標準関数型インターフェース

\`java.util.function\` パッケージに用意されています。

| インターフェース | メソッド | 用途 |
|---|---|---|
| Predicate<T> | boolean test(T t) | 条件判定 |
| Function<T,R> | R apply(T t) | 変換 |
| Consumer<T> | void accept(T t) | 消費（戻り値なし） |
| Supplier<T> | T get() | 生成（引数なし） |
| UnaryOperator<T> | T apply(T t) | 同じ型の変換 |
| BinaryOperator<T> | T apply(T t1, T t2) | 2引数の同型演算 |

\`\`\`java
import java.util.function.*;

Predicate<Integer> isEven = n -> n % 2 == 0;
System.out.println(isEven.test(4));  // true

Function<String, Integer> toLength = String::length;
System.out.println(toLength.apply("Java"));  // 4

Consumer<String> printer = System.out::println;
printer.accept("Hello");  // Hello

Supplier<Double> random = Math::random;
System.out.println(random.get());
\`\`\`

### Predicateの合成

\`\`\`java
Predicate<Integer> isPositive = n -> n > 0;
Predicate<Integer> isEven = n -> n % 2 == 0;

Predicate<Integer> isPositiveAndEven = isPositive.and(isEven);
Predicate<Integer> isPositiveOrEven = isPositive.or(isEven);
Predicate<Integer> isNotPositive = isPositive.negate();
\`\`\``
    },
    {
      id: "17-4",
      title: "メソッド参照",
      content: `## メソッド参照

ラムダ式をさらに簡潔に書く方法です。

### 4種類のメソッド参照

\`\`\`java
// 1. staticメソッド参照: クラス名::メソッド名
Function<String, Integer> parseInt = Integer::parseInt;
// ラムダ等価: s -> Integer.parseInt(s)

// 2. インスタンスメソッド参照（特定オブジェクト）
String str = "Hello";
Supplier<Integer> len = str::length;
// ラムダ等価: () -> str.length()

// 3. インスタンスメソッド参照（任意オブジェクト）
Function<String, String> upper = String::toUpperCase;
// ラムダ等価: s -> s.toUpperCase()

// 4. コンストラクタ参照
Supplier<ArrayList<String>> listFactory = ArrayList::new;
// ラムダ等価: () -> new ArrayList<>()
\`\`\`

### 実用例

\`\`\`java
List<String> names = Arrays.asList("Charlie", "Alice", "Bob");

// メソッド参照でソート
names.sort(String::compareTo);

// メソッド参照で出力
names.forEach(System.out::println);
\`\`\``
    },
    {
      id: "17-5",
      title: "ラムダ式の応用",
      content: `## ラムダ式の応用

### Comparator のラムダ実装

\`\`\`java
List<String> names = Arrays.asList("Charlie", "Alice", "Bob");

// 文字列長でソート
names.sort((a, b) -> a.length() - b.length());

// Comparator のファクトリメソッド
names.sort(Comparator.comparing(String::length));
names.sort(Comparator.comparing(String::length).reversed());
\`\`\`

### コレクション操作

\`\`\`java
List<Integer> numbers = Arrays.asList(1, 2, 3, 4, 5, 6, 7, 8, 9, 10);

// removeIf: 条件に合う要素を削除
numbers.removeIf(n -> n % 2 == 0);

// replaceAll: 全要素を変換
List<String> words = new ArrayList<>(Arrays.asList("hello", "world"));
words.replaceAll(String::toUpperCase);
// [HELLO, WORLD]

// forEach
Map<String, Integer> map = new HashMap<>();
map.put("A", 1);
map.put("B", 2);
map.forEach((key, value) ->
    System.out.println(key + " = " + value));
\`\`\``
    }
  ]
};
