import { Exercise } from "@/types/exercise";

export const chapter17Exercises: Exercise[] = [
  {
    type: "multiple_choice",
    id: "17-mc-1",
    question:
      "関数型インターフェースの条件として正しいものはどれですか？",
    options: [
      "抽象メソッドを1つだけ持つインターフェース",
      "staticメソッドを持たないインターフェース",
      "defaultメソッドを持たないインターフェース",
      "@FunctionalInterface アノテーションが必須",
    ],
    correctIndexes: [0],
    explanation:
      "関数型インターフェースは抽象メソッドを1つだけ持つインターフェースです（SAM: Single Abstract Method）。staticメソッドやdefaultメソッドはいくつ持っていても構いません。`@FunctionalInterface` アノテーションは任意ですが、付けることでコンパイラが関数型インターフェースの条件を検証してくれます。Objectクラスのpublicメソッド（toString、equalsなど）のオーバーライドは抽象メソッドのカウントに含まれません。",
  },
  {
    type: "multiple_choice",
    id: "17-mc-2",
    question:
      "次のうち、java.util.function パッケージに含まれる標準関数型インターフェースの説明として正しいものをすべて選びなさい。",
    options: [
      "Predicate<T> は T を受け取り boolean を返す",
      "Function<T,R> は T を受け取り R を返す",
      "Consumer<T> は T を受け取り T を返す",
      "Supplier<T> は引数なしで T を返す",
    ],
    correctIndexes: [0, 1, 3],
    explanation:
      "Consumer<T> は T を受け取り **何も返さない**（void）インターフェースです。`Predicate<T>` は `test(T)` メソッドでboolean、`Function<T,R>` は `apply(T)` メソッドでR型、`Consumer<T>` は `accept(T)` メソッドでvoid、`Supplier<T>` は `get()` メソッドでT型を返します。これらはラムダ式と組み合わせてStream APIなどで頻繁に使用されます。",
  },
  {
    type: "multiple_choice",
    id: "17-mc-3",
    question:
      "次のラムダ式のうち、コンパイルエラーになるものはどれですか？\n```java\n// 対象インターフェース: Function<String, Integer>\n```",
    options: [
      "s -> s.length()",
      "(String s) -> s.length()",
      "(s) -> { return s.length(); }",
      "s, t -> s.length()",
    ],
    correctIndexes: [3],
    explanation:
      "ラムダ式で複数のパラメータがある場合は括弧 `()` が必須です。`s, t -> ...` は構文エラーで `(s, t) -> ...` と書く必要があります。そもそも `Function<String, Integer>` は引数1つなので2つの引数を取るラムダ式は型の不一致でもエラーになります。選択肢1〜3はすべて正しい構文で、引数が1つの場合は括弧を省略でき、本体が1式の場合はreturnとブレースを省略できます。",
  },
  {
    type: "multiple_choice",
    id: "17-mc-4",
    question:
      "次のメソッド参照の種類として正しい組み合わせはどれですか？\n```java\nString::length       // (1)\nSystem.out::println  // (2)\nString::new          // (3)\nInteger::parseInt    // (4)\n```",
    options: [
      "(1)インスタンスメソッド参照 (2)バウンドメソッド参照 (3)コンストラクタ参照 (4)staticメソッド参照",
      "(1)staticメソッド参照 (2)インスタンスメソッド参照 (3)コンストラクタ参照 (4)staticメソッド参照",
      "(1)アンバウンドメソッド参照 (2)バウンドメソッド参照 (3)コンストラクタ参照 (4)staticメソッド参照",
      "(1)バウンドメソッド参照 (2)アンバウンドメソッド参照 (3)コンストラクタ参照 (4)staticメソッド参照",
    ],
    correctIndexes: [2],
    explanation:
      "メソッド参照には4種類あります。`String::length` はアンバウンドメソッド参照（特定のインスタンスに紐づかない。第1引数がレシーバになる）。`System.out::println` はバウンドメソッド参照（特定のインスタンスSystem.outに紐づく）。`String::new` はコンストラクタ参照。`Integer::parseInt` はstaticメソッド参照です。アンバウンドとバウンドの区別はOracle Gold試験の重要ポイントです。",
  },
  {
    type: "multiple_choice",
    id: "17-mc-5",
    question:
      "次のコードの出力結果として正しいものはどれですか？\n```java\nPredicate<String> p1 = s -> s.length() > 3;\nPredicate<String> p2 = s -> s.startsWith(\"J\");\nPredicate<String> combined = p1.and(p2);\n\nSystem.out.println(combined.test(\"Java\"));\nSystem.out.println(combined.test(\"Go\"));\nSystem.out.println(combined.test(\"JavaScript\"));\n```",
    options: [
      "true false true",
      "true true true",
      "false false true",
      "true false false",
    ],
    correctIndexes: [0],
    explanation:
      "`Predicate.and()` は2つの条件をAND結合します。\"Java\" は長さ4（>3でtrue）かつ\"J\"で始まる（true）のでtrue。\"Go\" は長さ2（>3でfalse）なのでfalse。\"JavaScript\" は長さ10（>3でtrue）かつ\"J\"で始まる（true）のでtrue。Predicateには `and()`、`or()`、`negate()` などのdefaultメソッドがあり、複雑な条件を合成できます。",
  },
  {
    type: "multiple_choice",
    id: "17-mc-6",
    question:
      "次のコードの出力結果として正しいものはどれですか？\n```java\nString str = \"Hello\";\nFunction<String, String> f1 = s -> s.toUpperCase();\nFunction<String, String> f2 = s -> s + \"!\";\nFunction<String, String> composed = f1.compose(f2);\nSystem.out.println(composed.apply(str));\n```",
    options: [
      "HELLO!",
      "Hello!",
      "HELLO!",
      "HELLO!を大文字にしたもの",
    ],
    correctIndexes: [0],
    explanation:
      "`compose()` は引数のFunctionを先に実行し、その結果を自身のFunctionに渡します。つまり `f1.compose(f2)` は「まずf2を適用し、次にf1を適用」する合成関数です。str=\"Hello\" → f2適用で \"Hello!\" → f1適用で \"HELLO!\" となります。一方 `andThen()` は逆の順序で、`f1.andThen(f2)` は「まずf1を適用し、次にf2を適用」します。compose()とandThen()の実行順序の違いは試験頻出です。",
  },
  {
    type: "multiple_choice",
    id: "17-mc-7",
    question:
      "次のインターフェースのうち、関数型インターフェースとして正しいものはどれですか？（すべて選択）\n```java\n// (1)\ninterface A {\n    void execute();\n    String toString();\n}\n// (2)\ninterface B {\n    void run();\n    void stop();\n}\n// (3)\ninterface C extends Runnable {\n    default void log() { }\n}\n// (4)\ninterface D {\n    static void helper() { }\n    void process();\n}\n```",
    options: [
      "(1)と(2)",
      "(1)、(3)、(4)",
      "(3)と(4)",
      "(1)と(4)",
    ],
    correctIndexes: [1],
    explanation:
      "(1)はexecute()が唯一の抽象メソッドです。toString()はObjectクラスのメソッドなので抽象メソッドのカウントに含まれません。(2)は抽象メソッドが2つ（run, stop）あるため不適格です。(3)はRunnableからrun()を継承し、log()はdefaultメソッドなので抽象メソッドは1つです。(4)はhelper()がstaticメソッドなので、process()が唯一の抽象メソッドです。",
  },
  {
    type: "multiple_choice",
    id: "17-mc-8",
    question:
      "ラムダ式からアクセスできる変数について正しい説明はどれですか？（すべて選択）",
    options: [
      "ラムダ式内からfinalなローカル変数にアクセスできる",
      "ラムダ式内から実質的final（effectively final）なローカル変数にアクセスできる",
      "ラムダ式内でキャプチャしたローカル変数の値を変更できる",
      "ラムダ式内からインスタンス変数にアクセスし値を変更できる",
    ],
    correctIndexes: [0, 1, 3],
    explanation:
      "ラムダ式はfinalまたは実質的final（宣言後に値が変更されない）のローカル変数にアクセスできます。しかし、キャプチャしたローカル変数の値をラムダ式内で変更することはできません（コンパイルエラー）。一方、インスタンス変数やクラス変数はこの制限を受けず、ラムダ式内からアクセスも変更もできます。これはラムダ式がローカル変数をキャプチャ（コピー）するのに対し、インスタンス変数はthis参照経由でアクセスするためです。",
  },
  {
    type: "multiple_choice",
    id: "17-mc-9",
    question:
      "次のコードの出力結果として正しいものはどれですか？\n```java\nBiFunction<String, String, String> concat = String::concat;\nSystem.out.println(concat.apply(\"Hello, \", \"World\"));\n\nBiPredicate<String, String> startsWith = String::startsWith;\nSystem.out.println(startsWith.test(\"JavaScript\", \"Java\"));\n```",
    options: [
      "Hello, World と true",
      "WorldHello,  と false",
      "コンパイルエラー",
      "Hello, World と false",
    ],
    correctIndexes: [0],
    explanation:
      "`String::concat` はアンバウンドインスタンスメソッド参照で、BiFunctionとして使用できます。第1引数がレシーバ（thisオブジェクト）、第2引数がconcatの引数になります。つまり `\"Hello, \".concat(\"World\")` = \"Hello, World\" です。同様に `String::startsWith` は `\"JavaScript\".startsWith(\"Java\")` = true です。アンバウンドメソッド参照では第1引数がメソッドのレシーバになる点が重要です。",
  },
  {
    type: "multiple_choice",
    id: "17-mc-10",
    question:
      "次のコードの出力結果として正しいものはどれですか？\n```java\nList<String> list = new ArrayList<>(List.of(\"c\", \"a\", \"b\"));\nlist.sort(Comparator.naturalOrder());\nlist.forEach(System.out::print);\nSystem.out.println();\nlist.replaceAll(String::toUpperCase);\nlist.forEach(s -> System.out.print(s + \" \"));\n```",
    options: [
      "abc と A B C ",
      "cab と C A B ",
      "abc と a b c ",
      "cba と C B A ",
    ],
    correctIndexes: [0],
    explanation:
      "`Comparator.naturalOrder()` は自然順序（Stringの場合はアルファベット順）でソートします。ソート後は [a, b, c] となり、`forEach` で連結すると \"abc\" です。`replaceAll(String::toUpperCase)` はリストの各要素を大文字に変換します（List.replaceAll()はJava 8以降）。結果は [A, B, C] となり、ラムダ式でスペース区切りで出力すると \"A B C \" です。",
  },
  {
    type: "multiple_choice",
    id: "17-mc-11",
    question:
      "次のコードの出力結果として正しいものはどれですか？\n```java\nint x = 10;\nRunnable r = () -> {\n    // x = 20; // コンパイルエラー\n    System.out.println(x);\n};\nx = 30; // この行を追加するとどうなるか？\nr.run();\n```",
    options: [
      "10",
      "30",
      "コンパイルエラー（x = 30の行）",
      "コンパイルエラー（ラムダ式内のxの行）",
    ],
    correctIndexes: [2],
    explanation:
      "ラムダ式がローカル変数xをキャプチャしているため、xは実質的final（effectively final）でなければなりません。`x = 30;` の代入によりxはeffectively finalではなくなるため、ラムダ式内でxを参照している行がコンパイルエラーになります。エラーの報告箇所はコンパイラにより異なりますが、xの再代入とラムダ式内での使用の組み合わせがエラーの原因です。",
  },
  {
    type: "multiple_choice",
    id: "17-mc-12",
    question:
      "プリミティブ型特殊化の関数型インターフェースについて正しいものはどれですか？（すべて選択）",
    options: [
      "IntPredicate は int を受け取り boolean を返す",
      "LongToIntFunction は long を受け取り int を返す",
      "ToDoubleFunction<T> は T を受け取り double を返す",
      "IntSupplier の戻り値型は Integer である",
    ],
    correctIndexes: [0, 1, 2],
    explanation:
      "プリミティブ型特殊化はオートボクシングのオーバーヘッドを避けるために提供されています。`IntPredicate` は `Predicate<Integer>` のプリミティブ版で `test(int)` を持ちます。`LongToIntFunction` は `applyAsInt(long)` を持ちます。`ToDoubleFunction<T>` は `applyAsDouble(T)` を持ちます。`IntSupplier` は `getAsInt()` でプリミティブ **int** を返します（Integerではありません）。",
  },
  {
    type: "multiple_choice",
    id: "17-mc-13",
    question:
      "次のコードについて正しい説明はどれですか？\n```java\nComparator<String> comp1 = (a, b) -> a.compareTo(b);\nComparator<String> comp2 = String::compareTo;\nComparator<String> comp3 = Comparator.naturalOrder();\n```",
    options: [
      "comp1とcomp2は等価だが、comp3は異なる動作をする",
      "3つとも同じソート結果を生成する",
      "comp2はstaticメソッド参照である",
      "comp3はラムダ式に変換できない",
    ],
    correctIndexes: [1],
    explanation:
      "3つとも文字列の自然順序（アルファベット順）で比較するComparatorです。comp1はラムダ式で明示的にcompareTo()を呼び出し、comp2はアンバウンドメソッド参照で第1引数がレシーバ、第2引数がcompareTo()の引数になります。comp3はComparatorのstaticメソッドが返す自然順序のComparatorです。実装は異なりますが、ソート結果は同一です。",
  },
  {
    type: "fill_in_blank",
    id: "17-fb-1",
    description:
      "ラムダ式を使って標準関数型インターフェースを実装するコードを完成させてください。",
    code: `import java.util.function.*;

// 文字列の長さを返す
Function<String, Integer> length = s -> s.____();

// 数値が偶数かどうかを判定する
Predicate<Integer> isEven = n -> n % 2 ____ 0;

// 値を標準出力に表示する
Consumer<String> printer = s -> System.out.____(s);

// 現在時刻のミリ秒を返す
Supplier<Long> now = () -> System.____();`,
    blanks: [
      { id: "b1", acceptedAnswers: ["length"] },
      { id: "b2", acceptedAnswers: ["=="] },
      { id: "b3", acceptedAnswers: ["println"] },
      { id: "b4", acceptedAnswers: ["currentTimeMillis"] },
    ],
    explanation:
      "4つの主要な関数型インターフェースの使用例です。`Function<T,R>` は変換処理（apply）、`Predicate<T>` は条件判定（test）、`Consumer<T>` は副作用のある処理（accept）、`Supplier<T>` は値の生成（get）に使われます。ラムダ式の本体が1つの式の場合、その式の結果が自動的にreturnされます。",
  },
  {
    type: "fill_in_blank",
    id: "17-fb-2",
    description:
      "メソッド参照を使ってラムダ式を書き換えるコードを完成させてください。",
    code: `import java.util.*;
import java.util.function.*;

// ラムダ式: s -> s.toUpperCase()
// メソッド参照:
Function<String, String> toUpper = String::____;

// ラムダ式: s -> System.out.println(s)
// メソッド参照:
Consumer<String> print = System.out::____;

// ラムダ式: () -> new ArrayList<>()
// メソッド参照:
Supplier<List<String>> listFactory = ArrayList::____;`,
    blanks: [
      { id: "b1", acceptedAnswers: ["toUpperCase"] },
      { id: "b2", acceptedAnswers: ["println"] },
      { id: "b3", acceptedAnswers: ["new"] },
    ],
    explanation:
      "メソッド参照はラムダ式の簡略表記です。`String::toUpperCase` はアンバウンドインスタンスメソッド参照で、ラムダ式の引数がメソッドのレシーバになります。`System.out::println` はバウンドインスタンスメソッド参照で、特定のオブジェクト（System.out）のメソッドを参照します。`ArrayList::new` はコンストラクタ参照で、Supplierのget()が呼ばれるたびに新しいArrayListを生成します。",
  },
  {
    type: "fill_in_blank",
    id: "17-fb-3",
    description:
      "UnaryOperatorとBinaryOperatorを使ったコードを完成させてください。",
    code: `import java.util.function.*;

// UnaryOperator は Function<T,T> の特殊化
UnaryOperator<String> shout = s -> s + "!";
System.out.println(shout.____(\"Hello\")); // "Hello!"

// BinaryOperator は BiFunction<T,T,T> の特殊化
BinaryOperator<Integer> max = (a, b) -> a > b ? a : b;
System.out.println(max.____(10, 20)); // 20

// Function の合成
Function<Integer, Integer> doubleIt = n -> n * 2;
Function<Integer, Integer> addTen = n -> n + 10;
Function<Integer, Integer> doubleThenAdd = doubleIt.____(addTen);
System.out.println(doubleThenAdd.apply(5)); // 20`,
    blanks: [
      { id: "b1", acceptedAnswers: ["apply"] },
      { id: "b2", acceptedAnswers: ["apply"] },
      { id: "b3", acceptedAnswers: ["andThen"] },
    ],
    explanation:
      "`UnaryOperator<T>` は `Function<T,T>` の特殊化で、同じ型を受け取り返します。`BinaryOperator<T>` は `BiFunction<T,T,T>` の特殊化です。いずれも `apply()` メソッドで実行します。`andThen()` はFunctionの合成メソッドで、最初のFunctionの結果を次のFunctionに渡します。`doubleIt.andThen(addTen).apply(5)` は 5*2=10、10+10=20 となります。逆順に合成する `compose()` メソッドもあります。",
  },
  {
    type: "fill_in_blank",
    id: "17-fb-4",
    description:
      "Predicateのデフォルトメソッドを使って複合条件を作成するコードを完成させてください。",
    code: `import java.util.function.*;

Predicate<Integer> isPositive = n -> n > 0;
Predicate<Integer> isEven = n -> n % 2 == 0;

// 正の偶数かどうかを判定（AND結合）
Predicate<Integer> isPositiveEven = isPositive.____(isEven);

// 正の数または偶数かどうかを判定（OR結合）
Predicate<Integer> isPositiveOrEven = isPositive.____(isEven);

// 正の数でないかどうかを判定（NOT）
Predicate<Integer> isNotPositive = isPositive.____();

System.out.println(isPositiveEven.test(4));   // true
System.out.println(isPositiveOrEven.test(-2)); // true
System.out.println(isNotPositive.test(-5));    // true`,
    blanks: [
      { id: "b1", acceptedAnswers: ["and"] },
      { id: "b2", acceptedAnswers: ["or"] },
      { id: "b3", acceptedAnswers: ["negate"] },
    ],
    explanation:
      "Predicateインターフェースには `and()`、`or()`、`negate()` の3つのデフォルトメソッドがあり、条件を合成できます。`and()` は両方trueの場合にtrue、`or()` はどちらかがtrueの場合にtrue、`negate()` は結果を反転します。さらに `Predicate.isEqual(target)` というstaticメソッドもあり、`Objects.equals(target, obj)` に基づく等価判定のPredicateを生成できます。",
  },
  {
    type: "fill_in_blank",
    id: "17-fb-5",
    description:
      "BiFunction と BiConsumer を使ったMapの操作コードを完成させてください。",
    code: `import java.util.*;
import java.util.function.*;

Map<String, Integer> scores = new HashMap<>();
scores.put("Alice", 80);
scores.put("Bob", 90);

// BiConsumer: Map の forEach で各エントリを処理
scores.____(
    (name, score) -> System.out.println(name + ": " + score)
);

// BiFunction: Map の replaceAll で全値を変換（10点加算）
scores.____(
    (name, score) -> score + 10
);

// Map.compute: キーに対する値を計算
scores.____(\"Alice\",
    (key, val) -> val * 2
);`,
    blanks: [
      { id: "b1", acceptedAnswers: ["forEach"] },
      { id: "b2", acceptedAnswers: ["replaceAll"] },
      { id: "b3", acceptedAnswers: ["compute"] },
    ],
    explanation:
      "Java 8以降のMapには関数型インターフェースを活用したメソッドが多数追加されました。`forEach(BiConsumer)` は各エントリに対して処理を実行します。`replaceAll(BiFunction)` はすべてのエントリの値を変換します。`compute(key, BiFunction)` は指定キーの値をBiFunctionで再計算します。他にも `computeIfAbsent`、`computeIfPresent`、`merge` などがあります。",
  },
  {
    type: "fill_in_blank",
    id: "17-fb-6",
    description:
      "Comparatorのstaticメソッドとメソッドチェーンを使ったコードを完成させてください。",
    code: `import java.util.*;

List<String> names = new ArrayList<>(
    List.of("Charlie", "alice", "Bob", "alice")
);

// 大文字小文字を無視してソート
names.sort(String.____);

// Comparator.comparing で文字列長でソート後、自然順序で二次ソート
Comparator<String> comp = Comparator.comparing(String::____)
    .____(Comparator.naturalOrder());

// nullを先頭に配置するComparator
Comparator<String> nullFirst = Comparator.____(Comparator.naturalOrder());`,
    blanks: [
      { id: "b1", acceptedAnswers: ["CASE_INSENSITIVE_ORDER"] },
      { id: "b2", acceptedAnswers: ["length"] },
      { id: "b3", acceptedAnswers: ["thenComparing"] },
      { id: "b4", acceptedAnswers: ["nullsFirst"] },
    ],
    explanation:
      "`String.CASE_INSENSITIVE_ORDER` は大文字小文字を無視するComparatorです。`Comparator.comparing()` はキー抽出関数を指定してComparatorを生成し、`thenComparing()` で二次ソート条件を追加します。`Comparator.nullsFirst()` はnull値を先頭に配置するComparatorラッパーで、null安全なソートが可能になります。`nullsLast()` もあります。",
  },
  {
    type: "fill_in_blank",
    id: "17-fb-7",
    description:
      "メソッド参照の4つの種類をそれぞれ使ったコードを完成させてください。",
    code: `import java.util.function.*;

// 1. staticメソッド参照
Function<String, Integer> parser = ____::parseInt;

// 2. バウンドインスタンスメソッド参照（特定オブジェクトのメソッド）
String greeting = "Hello";
Supplier<Integer> len = ____::length;

// 3. アンバウンドインスタンスメソッド参照（第1引数がレシーバ）
Function<String, String> upper = String::____;

// 4. コンストラクタ参照
Supplier<StringBuilder> sbFactory = ____::new;`,
    blanks: [
      { id: "b1", acceptedAnswers: ["Integer"] },
      { id: "b2", acceptedAnswers: ["greeting"] },
      { id: "b3", acceptedAnswers: ["toUpperCase"] },
      { id: "b4", acceptedAnswers: ["StringBuilder"] },
    ],
    explanation:
      "メソッド参照の4種類: (1) staticメソッド参照 `クラス名::staticメソッド名` はstaticメソッドを参照します。(2) バウンドインスタンスメソッド参照 `インスタンス::メソッド名` は特定のインスタンスのメソッドを参照し、引数がそのメソッドの引数になります。(3) アンバウンドインスタンスメソッド参照 `クラス名::インスタンスメソッド名` は第1引数がレシーバになります。(4) コンストラクタ参照 `クラス名::new` はコンストラクタを参照します。",
  },
  {
    type: "code_writing",
    id: "17-cw-1",
    description:
      "ラムダ式と標準関数型インターフェースを使って、文字列リストを以下の条件でフィルタリング・変換するプログラムを書いてください：\n1. Predicate で3文字以上の文字列だけをフィルタリング\n2. Function で大文字に変換\n3. Consumer で結果を出力\n入力リスト: {\"ab\", \"Java\", \"Go\", \"Kotlin\", \"C\"}",
    starterCode: `import java.util.*;
import java.util.function.*;

public class LambdaFilter {
    public static void main(String[] args) {
        List<String> langs = List.of("ab", "Java", "Go", "Kotlin", "C");
        // ここにコードを書いてください

    }
}`,
    expectedOutput: "JAVA\nKOTLIN",
    keywords: ["Predicate", "Function", "Consumer", "test", "apply", "accept"],
    sampleAnswer: `import java.util.*;
import java.util.function.*;

public class LambdaFilter {
    public static void main(String[] args) {
        List<String> langs = List.of("ab", "Java", "Go", "Kotlin", "C");

        Predicate<String> filter = s -> s.length() >= 3;
        Function<String, String> transform = String::toUpperCase;
        Consumer<String> output = System.out::println;

        for (String lang : langs) {
            if (filter.test(lang)) {
                output.accept(transform.apply(lang));
            }
        }
    }
}`,
    explanation:
      "このプログラムは3つの関数型インターフェースを組み合わせて使用しています。`Predicate.test()` で条件判定、`Function.apply()` で変換、`Consumer.accept()` で出力を行います。各処理をラムダ式/メソッド参照で定義し、変数に代入することで処理の意図が明確になります。この「フィルタ→変換→出力」のパターンはStream APIの基礎となる重要な概念です。",
  },
  {
    type: "code_writing",
    id: "17-cw-2",
    description:
      "自作の関数型インターフェース TriFunction<T, U, V, R> を定義し、3つの引数を受け取って結果を返すラムダ式を実装してください。このインターフェースを使って、3つの数値の加重平均を計算するプログラムを書いてください。\n加重平均の計算: (a*1 + b*2 + c*3) / 6.0",
    starterCode: `public class TriFunctionDemo {
    // ここに TriFunction インターフェースとメインメソッドを書いてください

}`,
    expectedOutput: "加重平均: 2.5",
    keywords: ["@FunctionalInterface", "interface", "apply"],
    sampleAnswer: `public class TriFunctionDemo {
    @FunctionalInterface
    interface TriFunction<T, U, V, R> {
        R apply(T t, U u, V v);
    }

    public static void main(String[] args) {
        TriFunction<Integer, Integer, Integer, Double> weightedAvg =
            (a, b, c) -> (a * 1 + b * 2 + c * 3) / 6.0;

        Double result = weightedAvg.apply(1, 2, 3);
        System.out.println("加重平均: " + result);
    }
}`,
    explanation:
      "Java標準ライブラリにはBiFunctionまでしかないため、3引数以上の関数型インターフェースは自分で定義する必要があります。`@FunctionalInterface` アノテーションを付けることで、コンパイラが抽象メソッドが1つだけであることを検証します。型パラメータを4つ（T, U, V, R）使うことで、異なる型の引数と戻り値に対応できます。ラムダ式では `(a, b, c) -> 式` のように複数引数を括弧で囲みます。",
  },
  {
    type: "code_writing",
    id: "17-cw-3",
    description:
      "Functionの合成（compose/andThen）を活用した文字列変換パイプラインを作成してください。以下の変換ステップを個別のFunctionとして定義し、合成して1つのパイプラインにすること：\n1. trim() - 前後の空白を除去\n2. toLowerCase() - 小文字に変換\n3. 空白を'_'に置換\n4. 先頭に'id_'を付与\n入力: \"  Hello World  \" → 出力: \"id_hello_world\"",
    starterCode: `import java.util.function.*;

public class FunctionPipeline {
    public static void main(String[] args) {
        // ここにコードを書いてください

    }
}`,
    expectedOutput: "id_hello_world",
    keywords: ["Function", "andThen", "compose", "apply"],
    sampleAnswer: `import java.util.function.*;

public class FunctionPipeline {
    public static void main(String[] args) {
        Function<String, String> trim = String::trim;
        Function<String, String> lower = String::toLowerCase;
        Function<String, String> replaceSpaces = s -> s.replace(' ', '_');
        Function<String, String> addPrefix = s -> "id_" + s;

        Function<String, String> pipeline = trim
            .andThen(lower)
            .andThen(replaceSpaces)
            .andThen(addPrefix);

        String result = pipeline.apply("  Hello World  ");
        System.out.println(result);
    }
}`,
    explanation:
      "`Function.andThen()` を連鎖的に呼び出すことで、複数の変換を1つのパイプラインに合成できます。実行順序は左から右（trim → lower → replaceSpaces → addPrefix）です。各ステップが独立したFunctionなので、テストや再利用が容易です。このパターンはStream APIの `map()` 操作と同じ考え方で、データ変換パイプラインの基礎になります。`compose()` は逆順（右から左）に合成する点に注意してください。",
  },
  {
    type: "code_writing",
    id: "17-cw-4",
    description:
      "ラムダ式とメソッド参照を使って、リスト操作のユーティリティメソッドを実装してください。以下のメソッドを作成すること：\n1. <T> List<T> filter(List<T> list, Predicate<T> predicate)\n2. <T, R> List<R> map(List<T> list, Function<T, R> mapper)\n3. <T> void forEach(List<T> list, Consumer<T> action)\n4. <T> T reduce(List<T> list, T identity, BinaryOperator<T> accumulator)\nこれらを組み合わせて、整数リストから偶数のみ抽出し、2倍にして合計を求めること。",
    starterCode: `import java.util.*;
import java.util.function.*;

public class ListUtils {
    // ここにコードを書いてください

    public static void main(String[] args) {
        List<Integer> nums = List.of(1, 2, 3, 4, 5, 6, 7, 8, 9, 10);
        // 偶数のみ抽出 → 2倍 → 合計
    }
}`,
    expectedOutput: "偶数: [2, 4, 6, 8, 10]\n2倍: [4, 8, 12, 16, 20]\n合計: 60",
    keywords: ["Predicate", "Function", "Consumer", "BinaryOperator", "filter", "map", "reduce"],
    sampleAnswer: `import java.util.*;
import java.util.function.*;

public class ListUtils {
    public static <T> List<T> filter(List<T> list, Predicate<T> predicate) {
        List<T> result = new ArrayList<>();
        for (T item : list) {
            if (predicate.test(item)) {
                result.add(item);
            }
        }
        return result;
    }

    public static <T, R> List<R> map(List<T> list, Function<T, R> mapper) {
        List<R> result = new ArrayList<>();
        for (T item : list) {
            result.add(mapper.apply(item));
        }
        return result;
    }

    public static <T> void forEach(List<T> list, Consumer<T> action) {
        for (T item : list) {
            action.accept(item);
        }
    }

    public static <T> T reduce(List<T> list, T identity, BinaryOperator<T> accumulator) {
        T result = identity;
        for (T item : list) {
            result = accumulator.apply(result, item);
        }
        return result;
    }

    public static void main(String[] args) {
        List<Integer> nums = List.of(1, 2, 3, 4, 5, 6, 7, 8, 9, 10);

        List<Integer> evens = filter(nums, n -> n % 2 == 0);
        System.out.println("偶数: " + evens);

        List<Integer> doubled = map(evens, n -> n * 2);
        System.out.println("2倍: " + doubled);

        Integer total = reduce(doubled, 0, Integer::sum);
        System.out.println("合計: " + total);
    }
}`,
    explanation:
      "このプログラムはStream APIの主要操作（filter, map, forEach, reduce）を関数型インターフェースを使って手動で実装したものです。`filter()` はPredicateで条件判定、`map()` はFunctionで変換、`forEach()` はConsumerで処理実行、`reduce()` はBinaryOperatorで累積計算を行います。`Integer::sum` はBinaryOperatorとして使えるメソッド参照です。この理解はStream APIを学ぶための基礎になります。",
  },
  {
    type: "code_writing",
    id: "17-cw-5",
    description:
      "関数型インターフェースを活用したストラテジーパターンを実装してください。以下の要件を満たすこと：\n1. 文字列のバリデーションルールをPredicate<String>で表現\n2. 複数のルールをand()で合成して複合バリデーションを作成\n3. バリデーション結果とエラーメッセージを返す仕組みを実装\nルール: パスワードが8文字以上、大文字を含む、数字を含む",
    starterCode: `import java.util.*;
import java.util.function.*;

public class Validator {
    // ここにコードを書いてください

    public static void main(String[] args) {
        // テスト
        validate("abc");
        validate("abcdefgh");
        validate("Abcdefgh");
        validate("Abcdefg1");
    }
}`,
    expectedOutput: "abc -> NG: [8文字以上必要, 大文字を含む必要あり, 数字を含む必要あり]\nabcdefgh -> NG: [大文字を含む必要あり, 数字を含む必要あり]\nAbcdefgh -> NG: [数字を含む必要あり]\nAbcdefg1 -> OK",
    keywords: ["Predicate", "and", "Function", "List"],
    sampleAnswer: `import java.util.*;
import java.util.function.*;

public class Validator {
    record Rule(Predicate<String> predicate, String message) {}

    static List<Rule> rules = List.of(
        new Rule(s -> s.length() >= 8, "8文字以上必要"),
        new Rule(s -> s.chars().anyMatch(Character::isUpperCase), "大文字を含む必要あり"),
        new Rule(s -> s.chars().anyMatch(Character::isDigit), "数字を含む必要あり")
    );

    public static void validate(String password) {
        List<String> errors = new ArrayList<>();
        for (Rule rule : rules) {
            if (!rule.predicate().test(password)) {
                errors.add(rule.message());
            }
        }
        if (errors.isEmpty()) {
            System.out.println(password + " -> OK");
        } else {
            System.out.println(password + " -> NG: " + errors);
        }
    }

    public static void main(String[] args) {
        validate("abc");
        validate("abcdefgh");
        validate("Abcdefgh");
        validate("Abcdefg1");
    }
}`,
    explanation:
      "ストラテジーパターンをラムダ式で簡潔に実装しています。各バリデーションルールを `Predicate<String>` とエラーメッセージのペアとして定義し、ルールリストに格納しています。新しいルールの追加はリストへの追加だけで完了します。`s.chars().anyMatch(Character::isUpperCase)` ではIntStreamとメソッド参照を使って文字の条件判定を行っています。このパターンは従来のストラテジーパターン（インターフェース+実装クラス）をラムダ式で大幅に簡略化したものです。",
  },
];
