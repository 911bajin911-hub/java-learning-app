import { Chapter } from "@/types/lesson";

export const chapter19: Chapter = {
  id: 19,
  title: "Stream API",
  phase: 3,
  description: "Stream APIによるコレクションの関数型データ処理",
  sections: [
    {
      id: "19-1",
      title: "Stream APIの概要",
      content: `## Stream APIの概要

Stream APIはJava 8で導入された、コレクションや配列などのデータソースに対して関数型スタイルの操作を行うためのAPIです。
従来のfor文やIteratorを使った手続き的な処理を、宣言的かつ簡潔に記述できるようになります。

### Streamとは

Streamはデータの流れを抽象化したもので、データソースそのものではありません。
以下の特徴を持ちます。

- **データを保持しない**: StreamはコレクションやI/Oチャネルなどのソースからデータを受け取り、パイプライン処理を行う
- **ソースを変更しない**: Streamの操作は元のデータソースを変更せず、新しいStreamや結果を生成する
- **遅延評価（Lazy Evaluation）**: 中間操作は終端操作が呼ばれるまで実行されない
- **一度しか使えない**: 一度消費されたStreamは再利用できない

\`\`\`java
import java.util.Arrays;
import java.util.List;
import java.util.stream.Stream;

public class StreamBasicDemo {
    public static void main(String[] args) {
        List<String> names = Arrays.asList("田中", "佐藤", "鈴木", "高橋", "田中");

        // 従来のfor文による処理
        for (String name : names) {
            if (name.startsWith("田")) {
                System.out.println(name);
            }
        }

        // Stream APIによる宣言的な処理
        names.stream()
             .filter(name -> name.startsWith("田"))
             .forEach(System.out::println);
    }
}
\`\`\`

### Streamパイプラインの構造

Streamの処理は3つのステップで構成されます。

1. **ソース（生成）**: Stream の生成元（コレクション、配列、ファイルなど）
2. **中間操作（Intermediate Operations）**: Streamを変換する操作（filter, map, sorted など）。0個以上の中間操作を連鎖できる
3. **終端操作（Terminal Operations）**: 結果を生成する操作（collect, forEach, reduce など）。パイプラインに1つだけ必要

\`\`\`java
import java.util.Arrays;
import java.util.List;
import java.util.stream.Collectors;

public class StreamPipelineDemo {
    public static void main(String[] args) {
        List<Integer> numbers = Arrays.asList(5, 3, 8, 1, 9, 2, 7, 4, 6);

        List<Integer> result = numbers.stream()  // ソース（生成）
            .filter(n -> n > 3)                  // 中間操作1
            .sorted()                            // 中間操作2
            .collect(Collectors.toList());        // 終端操作

        System.out.println(result); // [4, 5, 6, 7, 8, 9]
    }
}
\`\`\`

### Streamの再利用はできない

一度終端操作を実行したStreamは再利用できません。再利用しようとすると\`IllegalStateException\`がスローされます。

\`\`\`java
import java.util.stream.Stream;

public class StreamReuseDemo {
    public static void main(String[] args) {
        Stream<String> stream = Stream.of("A", "B", "C");
        stream.forEach(System.out::println); // OK: A B C

        // 同じStreamを再利用しようとするとエラー
        // stream.forEach(System.out::println);
        // → IllegalStateException: stream has already been operated upon or closed
    }
}
\`\`\`

認定試験では、Streamの遅延評価の仕組みと、パイプラインの実行順序に関する問題が頻出です。`,
    },
    {
      id: "19-2",
      title: "ストリームの生成",
      content: `## ストリームの生成

Streamはさまざまなデータソースから生成できます。用途に応じた生成方法を使い分けることが重要です。

### コレクションからの生成

最も一般的な方法は、Collectionインターフェースの\`stream()\`メソッドを使う方法です。

\`\`\`java
import java.util.*;
import java.util.stream.Stream;

public class StreamFromCollection {
    public static void main(String[] args) {
        // Listからの生成
        List<String> list = Arrays.asList("Java", "Python", "Go");
        Stream<String> listStream = list.stream();

        // SetからStreamの生成
        Set<Integer> set = new HashSet<>(Arrays.asList(1, 2, 3));
        Stream<Integer> setStream = set.stream();

        // MapからStreamの生成（entrySet経由）
        Map<String, Integer> map = new HashMap<>();
        map.put("Java", 1995);
        map.put("Python", 1991);
        Stream<Map.Entry<String, Integer>> mapStream = map.entrySet().stream();
    }
}
\`\`\`

### 配列からの生成

配列からStreamを生成するには\`Arrays.stream()\`または\`Stream.of()\`を使います。

\`\`\`java
import java.util.Arrays;
import java.util.stream.IntStream;
import java.util.stream.Stream;

public class StreamFromArray {
    public static void main(String[] args) {
        // Arrays.stream() を使用
        String[] arr = {"A", "B", "C"};
        Stream<String> stream1 = Arrays.stream(arr);

        // 部分配列からの生成（startInclusive, endExclusive）
        Stream<String> stream2 = Arrays.stream(arr, 0, 2); // "A", "B"

        // Stream.of() を使用
        Stream<String> stream3 = Stream.of("X", "Y", "Z");

        // プリミティブ型の配列
        int[] intArr = {1, 2, 3, 4, 5};
        IntStream intStream = Arrays.stream(intArr);
    }
}
\`\`\`

### Stream.of() と Stream.empty()

\`\`\`java
import java.util.stream.Stream;

public class StreamOfDemo {
    public static void main(String[] args) {
        // 個々の要素からStreamを生成
        Stream<String> stream = Stream.of("Java", "Kotlin", "Scala");

        // 単一要素のStream
        Stream<String> single = Stream.of("only");

        // 空のStream
        Stream<String> empty = Stream.empty();
        System.out.println(empty.count()); // 0
    }
}
\`\`\`

### Stream.generate() と Stream.iterate()

無限Streamを生成するための2つのファクトリメソッドがあります。

\`\`\`java
import java.util.stream.Stream;

public class InfiniteStreamDemo {
    public static void main(String[] args) {
        // generate: Supplierから無限Streamを生成
        Stream<Double> randoms = Stream.generate(Math::random);
        randoms.limit(5).forEach(System.out::println);

        // iterate: 初期値とUnaryOperatorから無限Streamを生成
        Stream<Integer> evenNumbers = Stream.iterate(0, n -> n + 2);
        evenNumbers.limit(5).forEach(System.out::println); // 0, 2, 4, 6, 8

        // Java 9以降: iterateにPredicateを指定して有限Streamを生成
        Stream<Integer> limited = Stream.iterate(0, n -> n < 10, n -> n + 2);
        limited.forEach(System.out::println); // 0, 2, 4, 6, 8
    }
}
\`\`\`

### プリミティブ型Streamの生成

ボクシング/アンボクシングのオーバーヘッドを避けるため、プリミティブ型専用のStreamが用意されています。

\`\`\`java
import java.util.stream.IntStream;
import java.util.stream.LongStream;
import java.util.stream.DoubleStream;

public class PrimitiveStreamDemo {
    public static void main(String[] args) {
        // IntStream.range(): endExclusive
        IntStream range = IntStream.range(1, 5);       // 1, 2, 3, 4
        // IntStream.rangeClosed(): endInclusive
        IntStream rangeClosed = IntStream.rangeClosed(1, 5); // 1, 2, 3, 4, 5

        // LongStream
        LongStream longStream = LongStream.rangeClosed(1L, 100L);
        System.out.println(longStream.sum()); // 5050

        // DoubleStream
        DoubleStream doubleStream = DoubleStream.of(1.5, 2.5, 3.5);
        System.out.println(doubleStream.average().getAsDouble()); // 2.5

        // プリミティブStreamとオブジェクトStreamの変換
        IntStream intStream = IntStream.of(1, 2, 3);
        Stream<Integer> boxed = intStream.boxed(); // IntStream → Stream<Integer>
    }
}
\`\`\`

### 文字列やファイルからの生成

\`\`\`java
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Paths;
import java.util.stream.Stream;

public class StreamFromOther {
    public static void main(String[] args) throws IOException {
        // 文字列をchar（int）のStreamに変換
        "Hello".chars().forEach(c -> System.out.print((char) c + " "));
        // H e l l o

        // 正規表現でSplitした結果をStreamにする
        Stream<String> words = java.util.regex.Pattern.compile(",")
            .splitAsStream("Java,Python,Go");
        words.forEach(System.out::println);

        // ファイルの各行をStreamとして取得
        // try-with-resources で確実にクローズする
        try (Stream<String> lines = Files.lines(Paths.get("data.txt"))) {
            lines.filter(line -> !line.isEmpty())
                 .forEach(System.out::println);
        }
    }
}
\`\`\`

試験では\`IntStream.range()\`と\`IntStream.rangeClosed()\`の違い、および\`Stream.iterate()\`の動作に関する問題がよく出題されます。`,
    },
    {
      id: "19-3",
      title: "中間操作（filter, map, sorted等）",
      content: `## 中間操作（filter, map, sorted等）

中間操作（Intermediate Operations）はStreamを受け取り、新しいStreamを返す操作です。
遅延評価されるため、終端操作が呼ばれるまで実際の処理は実行されません。

### filter - 条件による絞り込み

\`filter(Predicate<T>)\`は、条件を満たす要素のみを含む新しいStreamを返します。

\`\`\`java
import java.util.Arrays;
import java.util.List;
import java.util.stream.Collectors;

public class FilterDemo {
    public static void main(String[] args) {
        List<Integer> numbers = Arrays.asList(1, 2, 3, 4, 5, 6, 7, 8, 9, 10);

        // 偶数のみ抽出
        List<Integer> evens = numbers.stream()
            .filter(n -> n % 2 == 0)
            .collect(Collectors.toList());
        System.out.println(evens); // [2, 4, 6, 8, 10]

        // 複数条件の組み合わせ
        List<Integer> result = numbers.stream()
            .filter(n -> n > 3)
            .filter(n -> n < 8)
            .collect(Collectors.toList());
        System.out.println(result); // [4, 5, 6, 7]
    }
}
\`\`\`

### map - 要素の変換

\`map(Function<T, R>)\`は各要素を別の型や値に変換します。

\`\`\`java
import java.util.Arrays;
import java.util.List;
import java.util.stream.Collectors;

public class MapDemo {
    public static void main(String[] args) {
        List<String> names = Arrays.asList("java", "python", "go");

        // 大文字に変換
        List<String> upper = names.stream()
            .map(String::toUpperCase)
            .collect(Collectors.toList());
        System.out.println(upper); // [JAVA, PYTHON, GO]

        // 文字列の長さを取得
        List<Integer> lengths = names.stream()
            .map(String::length)
            .collect(Collectors.toList());
        System.out.println(lengths); // [4, 6, 2]

        // mapToInt でプリミティブStreamに変換（ボクシング回避）
        int totalLength = names.stream()
            .mapToInt(String::length)
            .sum();
        System.out.println(totalLength); // 12
    }
}
\`\`\`

### flatMap - ネストの平坦化

\`flatMap(Function<T, Stream<R>>)\`は各要素をStreamに変換し、すべてを1つのStreamに平坦化します。

\`\`\`java
import java.util.Arrays;
import java.util.List;
import java.util.stream.Collectors;

public class FlatMapDemo {
    public static void main(String[] args) {
        List<List<String>> nested = Arrays.asList(
            Arrays.asList("Java", "Kotlin"),
            Arrays.asList("Python", "Ruby"),
            Arrays.asList("Go", "Rust")
        );

        // flatMapでネストされたリストを平坦化
        List<String> flat = nested.stream()
            .flatMap(List::stream)
            .collect(Collectors.toList());
        System.out.println(flat); // [Java, Kotlin, Python, Ruby, Go, Rust]

        // 文字列を文字単位に分解
        List<String> words = Arrays.asList("Hello", "World");
        List<String> chars = words.stream()
            .flatMap(word -> Arrays.stream(word.split("")))
            .collect(Collectors.toList());
        System.out.println(chars); // [H, e, l, l, o, W, o, r, l, d]
    }
}
\`\`\`

### sorted - ソート

\`sorted()\`は自然順序で、\`sorted(Comparator)\`は指定した比較ロジックでソートします。

\`\`\`java
import java.util.Arrays;
import java.util.Comparator;
import java.util.List;
import java.util.stream.Collectors;

public class SortedDemo {
    public static void main(String[] args) {
        List<String> names = Arrays.asList("Charlie", "Alice", "Bob");

        // 自然順序（アルファベット順）
        List<String> sorted = names.stream()
            .sorted()
            .collect(Collectors.toList());
        System.out.println(sorted); // [Alice, Bob, Charlie]

        // 逆順
        List<String> reversed = names.stream()
            .sorted(Comparator.reverseOrder())
            .collect(Collectors.toList());
        System.out.println(reversed); // [Charlie, Bob, Alice]

        // 文字列の長さでソート
        List<String> byLength = names.stream()
            .sorted(Comparator.comparingInt(String::length))
            .collect(Collectors.toList());
        System.out.println(byLength); // [Bob, Alice, Charlie]
    }
}
\`\`\`

### distinct, limit, skip, peek

\`\`\`java
import java.util.Arrays;
import java.util.List;
import java.util.stream.Collectors;

public class OtherIntermediateDemo {
    public static void main(String[] args) {
        // distinct: 重複を除去（equalsに基づく）
        List<Integer> nums = Arrays.asList(1, 2, 2, 3, 3, 3, 4);
        List<Integer> unique = nums.stream()
            .distinct()
            .collect(Collectors.toList());
        System.out.println(unique); // [1, 2, 3, 4]

        // limit: 先頭n個を取得
        List<Integer> first3 = nums.stream()
            .limit(3)
            .collect(Collectors.toList());
        System.out.println(first3); // [1, 2, 2]

        // skip: 先頭n個をスキップ
        List<Integer> skipped = nums.stream()
            .skip(4)
            .collect(Collectors.toList());
        System.out.println(skipped); // [3, 3, 4]

        // peek: 各要素を覗き見（デバッグ用途）
        List<Integer> result = nums.stream()
            .filter(n -> n > 1)
            .peek(n -> System.out.println("フィルタ通過: " + n))
            .map(n -> n * 10)
            .peek(n -> System.out.println("変換後: " + n))
            .collect(Collectors.toList());
    }
}
\`\`\`

### 遅延評価の確認

中間操作が遅延評価されることを実際に確認してみましょう。

\`\`\`java
import java.util.Arrays;
import java.util.List;

public class LazyEvaluationDemo {
    public static void main(String[] args) {
        List<Integer> numbers = Arrays.asList(1, 2, 3, 4, 5);

        // 終端操作がないため、filter/mapは一切実行されない
        numbers.stream()
            .filter(n -> {
                System.out.println("filter: " + n);
                return n > 2;
            })
            .map(n -> {
                System.out.println("map: " + n);
                return n * 10;
            });
        // ↑ 何も出力されない！

        System.out.println("--- 終端操作を追加 ---");

        // 終端操作を追加すると実行される
        numbers.stream()
            .filter(n -> {
                System.out.println("filter: " + n);
                return n > 2;
            })
            .map(n -> {
                System.out.println("map: " + n);
                return n * 10;
            })
            .forEach(n -> System.out.println("result: " + n));
        // filter: 1 → filter: 2 → filter: 3 → map: 3 → result: 30
        // → filter: 4 → map: 4 → result: 40 → filter: 5 → map: 5 → result: 50
    }
}
\`\`\`

試験では遅延評価の動作（中間操作は要素ごとにパイプライン全体を通過する）を正確に理解しているかが問われます。`,
    },
    {
      id: "19-4",
      title: "終端操作（collect, reduce, forEach等）",
      content: `## 終端操作（collect, reduce, forEach等）

終端操作（Terminal Operations）はStreamパイプラインの最終処理で、結果を生成してStreamを消費します。
終端操作が呼ばれることで初めて中間操作が実行されます。

### forEach / forEachOrdered

\`forEach\`は各要素に対してアクションを実行します。順序が保証される\`forEachOrdered\`もあります。

\`\`\`java
import java.util.Arrays;
import java.util.List;

public class ForEachDemo {
    public static void main(String[] args) {
        List<String> items = Arrays.asList("A", "B", "C", "D");

        // forEachで各要素を処理
        items.stream().forEach(System.out::println);

        // 並列ストリームでは順序が保証されない
        items.parallelStream().forEach(System.out::println);
        // 出力順序は不定（例: C, A, D, B）

        // forEachOrderedなら並列でも順序を保証
        items.parallelStream().forEachOrdered(System.out::println);
        // A, B, C, D（順序保証）
    }
}
\`\`\`

### collect - 結果の収集

\`collect\`はStreamの要素を可変コンテナに集約する最も強力な終端操作です。

\`\`\`java
import java.util.*;
import java.util.stream.Collectors;
import java.util.stream.Stream;

public class CollectDemo {
    public static void main(String[] args) {
        List<String> names = Arrays.asList("Java", "Python", "Go", "Java", "Rust");

        // Listに収集
        List<String> list = names.stream()
            .filter(n -> n.length() > 2)
            .collect(Collectors.toList());

        // Setに収集（重複排除）
        Set<String> set = names.stream()
            .collect(Collectors.toSet());
        System.out.println(set); // [Java, Go, Rust, Python]（順序不定）

        // 特定のコレクション型に収集
        TreeSet<String> treeSet = names.stream()
            .collect(Collectors.toCollection(TreeSet::new));
        System.out.println(treeSet); // [Go, Java, Python, Rust]（ソート済み）

        // 文字列結合
        String joined = names.stream()
            .collect(Collectors.joining(", "));
        System.out.println(joined); // Java, Python, Go, Java, Rust
    }
}
\`\`\`

### reduce - 畳み込み

\`reduce\`はStreamの要素を1つの結果に畳み込みます。3つのオーバーロードがあります。

\`\`\`java
import java.util.Arrays;
import java.util.List;
import java.util.Optional;

public class ReduceDemo {
    public static void main(String[] args) {
        List<Integer> numbers = Arrays.asList(1, 2, 3, 4, 5);

        // 1. reduce(BinaryOperator) → Optional<T>を返す
        Optional<Integer> sum1 = numbers.stream()
            .reduce((a, b) -> a + b);
        sum1.ifPresent(System.out::println); // 15

        // 2. reduce(identity, BinaryOperator) → T を返す
        //    identityは初期値（空のStreamでもこの値が返される）
        Integer sum2 = numbers.stream()
            .reduce(0, Integer::sum);
        System.out.println(sum2); // 15

        // 3. reduce(identity, BiFunction, BinaryOperator) → 並列処理向け
        Integer sum3 = numbers.parallelStream()
            .reduce(0, Integer::sum, Integer::sum);
        System.out.println(sum3); // 15

        // 最大値の取得
        Optional<Integer> max = numbers.stream()
            .reduce(Integer::max);
        max.ifPresent(v -> System.out.println("最大値: " + v)); // 最大値: 5

        // 文字列の連結
        List<String> words = Arrays.asList("Java", "Stream", "API");
        String sentence = words.stream()
            .reduce("", (a, b) -> a + " " + b);
        System.out.println(sentence.trim()); // Java Stream API
    }
}
\`\`\`

### count, min, max

\`\`\`java
import java.util.Arrays;
import java.util.Comparator;
import java.util.List;
import java.util.Optional;

public class CountMinMaxDemo {
    public static void main(String[] args) {
        List<Integer> numbers = Arrays.asList(3, 1, 4, 1, 5, 9, 2, 6);

        // count: 要素数を返す
        long count = numbers.stream()
            .filter(n -> n > 3)
            .count();
        System.out.println("3より大きい要素数: " + count); // 4

        // min: 最小値をOptionalで返す
        Optional<Integer> min = numbers.stream()
            .min(Comparator.naturalOrder());
        min.ifPresent(v -> System.out.println("最小値: " + v)); // 最小値: 1

        // max: 最大値をOptionalで返す
        Optional<Integer> max = numbers.stream()
            .max(Comparator.naturalOrder());
        max.ifPresent(v -> System.out.println("最大値: " + v)); // 最大値: 9
    }
}
\`\`\`

### findFirst, findAny, anyMatch, allMatch, noneMatch

\`\`\`java
import java.util.Arrays;
import java.util.List;
import java.util.Optional;

public class FindMatchDemo {
    public static void main(String[] args) {
        List<Integer> numbers = Arrays.asList(2, 4, 6, 8, 10);

        // findFirst: 最初の要素を返す
        Optional<Integer> first = numbers.stream()
            .filter(n -> n > 5)
            .findFirst();
        first.ifPresent(v -> System.out.println("最初の要素: " + v)); // 6

        // findAny: いずれかの要素を返す（並列処理で有用）
        Optional<Integer> any = numbers.parallelStream()
            .filter(n -> n > 5)
            .findAny();
        any.ifPresent(v -> System.out.println("いずれかの要素: " + v));

        // anyMatch: いずれかの要素が条件を満たすか
        boolean hasEven = numbers.stream().anyMatch(n -> n % 2 == 0);
        System.out.println("偶数が含まれる: " + hasEven); // true

        // allMatch: すべての要素が条件を満たすか
        boolean allEven = numbers.stream().allMatch(n -> n % 2 == 0);
        System.out.println("すべて偶数: " + allEven); // true

        // noneMatch: いずれの要素も条件を満たさないか
        boolean noNegative = numbers.stream().noneMatch(n -> n < 0);
        System.out.println("負数なし: " + noNegative); // true
    }
}
\`\`\`

### toArray

\`\`\`java
import java.util.stream.Stream;

public class ToArrayDemo {
    public static void main(String[] args) {
        // Object[]に変換
        Object[] arr1 = Stream.of("A", "B", "C").toArray();

        // 型を指定して配列に変換
        String[] arr2 = Stream.of("A", "B", "C")
            .toArray(String[]::new);
        System.out.println(java.util.Arrays.toString(arr2)); // [A, B, C]
    }
}
\`\`\`

試験では\`reduce\`の3つのオーバーロードの違い、および\`findFirst\`と\`findAny\`の並列時の挙動の違いに注意が必要です。`,
    },
    {
      id: "19-5",
      title: "Collectorsと並列ストリーム",
      content: `## Collectorsと並列ストリーム

Collectorsクラスはcollect操作で使う便利な定義済みCollectorを多数提供しています。
また、並列ストリームを使うことでマルチコアCPUの性能を活用できます。

### Collectorsの主要メソッド

\`\`\`java
import java.util.*;
import java.util.stream.Collectors;

public class CollectorsDemo {
    record Employee(String name, String dept, int salary) {}

    public static void main(String[] args) {
        List<Employee> employees = Arrays.asList(
            new Employee("田中", "開発", 500000),
            new Employee("佐藤", "営業", 450000),
            new Employee("鈴木", "開発", 600000),
            new Employee("高橋", "営業", 480000),
            new Employee("伊藤", "開発", 550000)
        );

        // counting: 要素数
        long count = employees.stream()
            .collect(Collectors.counting());
        System.out.println("人数: " + count); // 5

        // summingInt: 合計
        int totalSalary = employees.stream()
            .collect(Collectors.summingInt(Employee::salary));
        System.out.println("給与合計: " + totalSalary);

        // averagingInt: 平均
        double avgSalary = employees.stream()
            .collect(Collectors.averagingInt(Employee::salary));
        System.out.println("平均給与: " + avgSalary);

        // summarizingInt: 統計情報（count, sum, min, max, average）
        IntSummaryStatistics stats = employees.stream()
            .collect(Collectors.summarizingInt(Employee::salary));
        System.out.println("統計: " + stats);
    }
}
\`\`\`

### groupingBy - グループ化

\`\`\`java
import java.util.*;
import java.util.stream.Collectors;

public class GroupingByDemo {
    record Employee(String name, String dept, int salary) {}

    public static void main(String[] args) {
        List<Employee> employees = Arrays.asList(
            new Employee("田中", "開発", 500000),
            new Employee("佐藤", "営業", 450000),
            new Employee("鈴木", "開発", 600000),
            new Employee("高橋", "営業", 480000),
            new Employee("伊藤", "開発", 550000)
        );

        // 部署ごとにグループ化
        Map<String, List<Employee>> byDept = employees.stream()
            .collect(Collectors.groupingBy(Employee::dept));
        // {開発=[田中, 鈴木, 伊藤], 営業=[佐藤, 高橋]}

        // 部署ごとの人数
        Map<String, Long> countByDept = employees.stream()
            .collect(Collectors.groupingBy(
                Employee::dept,
                Collectors.counting()
            ));
        System.out.println(countByDept); // {開発=3, 営業=2}

        // 部署ごとの平均給与
        Map<String, Double> avgByDept = employees.stream()
            .collect(Collectors.groupingBy(
                Employee::dept,
                Collectors.averagingInt(Employee::salary)
            ));
        System.out.println(avgByDept);

        // 部署ごとの最高給与者
        Map<String, Optional<Employee>> maxByDept = employees.stream()
            .collect(Collectors.groupingBy(
                Employee::dept,
                Collectors.maxBy(Comparator.comparingInt(Employee::salary))
            ));
    }
}
\`\`\`

### partitioningBy - 2分割

\`\`\`java
import java.util.*;
import java.util.stream.Collectors;

public class PartitioningByDemo {
    public static void main(String[] args) {
        List<Integer> numbers = Arrays.asList(1, 2, 3, 4, 5, 6, 7, 8, 9, 10);

        // 偶数/奇数で2分割
        Map<Boolean, List<Integer>> partition = numbers.stream()
            .collect(Collectors.partitioningBy(n -> n % 2 == 0));
        System.out.println("偶数: " + partition.get(true));  // [2, 4, 6, 8, 10]
        System.out.println("奇数: " + partition.get(false)); // [1, 3, 5, 7, 9]

        // 2分割 + 要素数カウント
        Map<Boolean, Long> countPartition = numbers.stream()
            .collect(Collectors.partitioningBy(
                n -> n % 2 == 0,
                Collectors.counting()
            ));
        System.out.println(countPartition); // {false=5, true=5}
    }
}
\`\`\`

### toMap - Mapへの収集

\`\`\`java
import java.util.*;
import java.util.stream.Collectors;

public class ToMapDemo {
    record Employee(String name, String dept, int salary) {}

    public static void main(String[] args) {
        List<Employee> employees = Arrays.asList(
            new Employee("田中", "開発", 500000),
            new Employee("佐藤", "営業", 450000),
            new Employee("鈴木", "開発", 600000)
        );

        // 名前をキー、給与を値とするMapを作成
        Map<String, Integer> salaryMap = employees.stream()
            .collect(Collectors.toMap(
                Employee::name,
                Employee::salary
            ));
        System.out.println(salaryMap); // {田中=500000, 佐藤=450000, 鈴木=600000}

        // キーが重複する場合はマージ関数を指定（指定しないとIllegalStateException）
        Map<String, Integer> deptMaxSalary = employees.stream()
            .collect(Collectors.toMap(
                Employee::dept,
                Employee::salary,
                Integer::max  // 重複時は大きい方を採用
            ));
        System.out.println(deptMaxSalary); // {開発=600000, 営業=450000}
    }
}
\`\`\`

### 並列ストリーム

並列ストリームはFork/Joinフレームワークを内部で使用し、処理を複数スレッドで並列実行します。

\`\`\`java
import java.util.Arrays;
import java.util.List;
import java.util.stream.Collectors;

public class ParallelStreamDemo {
    public static void main(String[] args) {
        List<Integer> numbers = Arrays.asList(1, 2, 3, 4, 5, 6, 7, 8, 9, 10);

        // parallelStream() で並列ストリームを生成
        long sum1 = numbers.parallelStream()
            .mapToLong(Integer::longValue)
            .sum();

        // stream().parallel() でも並列化可能
        long sum2 = numbers.stream()
            .parallel()
            .mapToLong(Integer::longValue)
            .sum();

        // sequential() で逐次処理に戻す
        long sum3 = numbers.parallelStream()
            .sequential()
            .mapToLong(Integer::longValue)
            .sum();

        // スレッド名を表示して並列実行を確認
        numbers.parallelStream()
            .forEach(n -> System.out.println(
                Thread.currentThread().getName() + ": " + n));
    }
}
\`\`\`

### 並列ストリームの注意点

\`\`\`java
import java.util.ArrayList;
import java.util.Collections;
import java.util.List;
import java.util.stream.Collectors;
import java.util.stream.IntStream;

public class ParallelCautionDemo {
    public static void main(String[] args) {
        // 注意1: 副作用のある操作は避ける（スレッドセーフでない）
        List<Integer> unsafeList = new ArrayList<>();
        IntStream.rangeClosed(1, 1000)
            .parallel()
            .forEach(unsafeList::add); // 危険！ConcurrentModificationException の可能性
        // 正しい方法: collectを使う
        List<Integer> safeList = IntStream.rangeClosed(1, 1000)
            .parallel()
            .boxed()
            .collect(Collectors.toList());

        // 注意2: reduceのidentityは結合法則を満たす必要がある
        // 正しい例: 0 + a = a（加法の単位元）
        int sum = IntStream.rangeClosed(1, 10)
            .parallel()
            .reduce(0, Integer::sum); // OK

        // 注意3: 順序に依存する操作では性能が低下する可能性がある
        // forEachOrderedは順序を保証するが並列の利点が減る
        IntStream.rangeClosed(1, 10)
            .parallel()
            .forEachOrdered(System.out::println);

        // 注意4: データ量が少ない場合は並列化のオーバーヘッドで逆に遅くなる
        // 一般的には10,000要素以上で並列化の恩恵がある
    }
}
\`\`\`

試験では\`groupingBy\`のネストした使い方、\`toMap\`のキー重複時の挙動、並列ストリームにおけるreduceのidentity条件（結合法則・単位元）について正確な理解が求められます。`,
    },
  ],
};
