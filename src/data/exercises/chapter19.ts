import { Exercise } from "@/types/exercise";

export const chapter19Exercises: Exercise[] = [
  {
    type: "multiple_choice",
    id: "19-mc-1",
    question:
      "次のコードの出力結果として正しいものはどれですか？\n```java\nList<Integer> list = List.of(3, 1, 4, 1, 5, 9);\nlong count = list.stream()\n    .filter(n -> n > 3)\n    .distinct()\n    .count();\nSystem.out.println(count);\n```",
    options: ["2", "3", "4", "6"],
    correctIndexes: [1],
    explanation:
      "filter(n -> n > 3) により [4, 5, 9] が残ります。distinct() で重複を除去しますが、すでに重複はないため [4, 5, 9] のままです。count() で要素数3が返されます。filterは中間操作、countは終端操作です。",
  },
  {
    type: "multiple_choice",
    id: "19-mc-2",
    question:
      "Stream APIにおいて、中間操作（intermediate operation）はどれですか？（すべて選択）",
    options: [
      "filter()",
      "collect()",
      "map()",
      "forEach()",
      "sorted()",
      "reduce()",
    ],
    correctIndexes: [0, 2, 4],
    explanation:
      "中間操作はStreamを返し、遅延評価されます。filter()、map()、sorted() は中間操作です。collect()、forEach()、reduce() は終端操作であり、ストリームパイプラインの実行をトリガーします。中間操作だけではストリームは処理されません。",
  },
  {
    type: "multiple_choice",
    id: "19-mc-3",
    question:
      "次のコードの出力結果として正しいものはどれですか？\n```java\nList<String> list = List.of(\"apple\", \"banana\", \"cherry\", \"avocado\");\nOptional<String> result = list.stream()\n    .filter(s -> s.startsWith(\"a\"))\n    .findFirst();\nSystem.out.println(result.orElse(\"none\"));\n```",
    options: ["apple", "avocado", "none", "Optional[apple]"],
    correctIndexes: [0],
    explanation:
      "filter(s -> s.startsWith(\"a\")) により \"apple\" と \"avocado\" が残りますが、findFirst() は最初の要素 \"apple\" をOptionalで返します。orElse(\"none\") はOptionalに値がある場合はその値を返すため、\"apple\" が出力されます。",
  },
  {
    type: "multiple_choice",
    id: "19-mc-4",
    question:
      "次のコードの出力結果として正しいものはどれですか？\n```java\nList<String> list = List.of(\"Java\", \"Python\", \"Go\", \"Rust\");\nString result = list.stream()\n    .reduce(\"\", (a, b) -> a + b + \",\");\nSystem.out.println(result);\n```",
    options: [
      "Java,Python,Go,Rust,",
      "Java,Python,Go,Rust",
      ",Java,Python,Go,Rust",
      "コンパイルエラー",
    ],
    correctIndexes: [0],
    explanation:
      "reduce(\"\", (a, b) -> a + b + \",\") は初期値\"\"から始めて、各要素を連結し末尾に\",\"を付加します。結果は \"Java,Python,Go,Rust,\" となります。reduceの第1引数は初期値（identity）、第2引数はBinaryOperatorです。",
  },
  {
    type: "multiple_choice",
    id: "19-mc-5",
    question:
      "Collectors.groupingBy() に関する説明として正しいものはどれですか？（すべて選択）",
    options: [
      "要素をキーでグループ化し、Map<K, List<V>> を返す",
      "下流コレクター（downstream collector）を指定できる",
      "中間操作である",
      "戻り値の型は常にMap<String, List<Object>>である",
    ],
    correctIndexes: [0, 1],
    explanation:
      "Collectors.groupingBy() は終端操作 collect() と共に使用し、要素をキーでグループ化して Map<K, List<V>> を返します。第2引数に下流コレクター（例：Collectors.counting()）を指定することもできます。中間操作ではなくコレクターであり、キーの型はString以外も使えます。",
  },
  {
    type: "fill_in_blank",
    id: "19-fb-1",
    description:
      "IntStreamを使って1から10までの合計を求めるコードを完成させてください。",
    code: `int sum = IntStream.____(1, 11)
    .____();
System.out.println(sum); // 55`,
    blanks: [
      { id: "b1", acceptedAnswers: ["range", "range"] },
      { id: "b2", acceptedAnswers: ["sum", "sum()"] },
    ],
    explanation:
      "IntStream.range(1, 11) は1から10までの整数ストリームを生成します（終了値は含まない）。sum() はIntStreamの終端操作で、全要素の合計を返します。rangeClosed(1, 10) でも同じ結果が得られます。",
  },
  {
    type: "fill_in_blank",
    id: "19-fb-2",
    description:
      "リストの要素をカンマ区切りの文字列に結合するコードを完成させてください。",
    code: `List<String> list = List.of("A", "B", "C");
String result = list.stream()
    .collect(Collectors.____(____));
System.out.println(result); // A,B,C`,
    blanks: [
      { id: "b1", acceptedAnswers: ["joining"] },
      { id: "b2", acceptedAnswers: ["\",\"", "','", ","] },
    ],
    explanation:
      "Collectors.joining(\",\") は文字列ストリームの要素を指定した区切り文字で結合します。joining() にはプレフィックスとサフィックスを指定するオーバーロードもあり、joining(\",\", \"[\", \"]\") とすると \"[A,B,C]\" のようになります。",
  },
  {
    type: "fill_in_blank",
    id: "19-fb-3",
    description:
      "Stream.of()で生成したストリームに対してflatMapを使い、ネストされたリストを平坦化するコードを完成させてください。",
    code: `List<List<Integer>> nested = List.of(
    List.of(1, 2), List.of(3, 4), List.of(5)
);
List<Integer> flat = nested.stream()
    .____(list -> list.____())
    .collect(Collectors.toList());
System.out.println(flat); // [1, 2, 3, 4, 5]`,
    blanks: [
      { id: "b1", acceptedAnswers: ["flatMap"] },
      { id: "b2", acceptedAnswers: ["stream"] },
    ],
    explanation:
      "flatMap() は各要素をストリームに変換し、それらを1つのストリームに平坦化する中間操作です。ネストされたコレクションを1レベル平坦化する場合に最適です。map()ではStream<Stream<Integer>>になってしまいますが、flatMap()ではStream<Integer>になります。",
  },
  {
    type: "code_writing",
    id: "19-cw-1",
    description:
      "文字列リスト [\"apple\", \"banana\", \"cherry\", \"date\", \"elderberry\"] から、文字数が5以上の要素だけを大文字に変換し、アルファベット順にソートしたリストを返すStream処理を書いてください。",
    starterCode: `import java.util.*;
import java.util.stream.*;

public class StreamExercise {
    public static void main(String[] args) {
        List<String> fruits = List.of("apple", "banana", "cherry", "date", "elderberry");
        // ここにStream処理を書いてください

    }
}`,
    expectedOutput: "[APPLE, BANANA, CHERRY, ELDERBERRY]",
    keywords: ["stream", "filter", "map", "toUpperCase", "sorted", "collect"],
    sampleAnswer: `import java.util.*;
import java.util.stream.*;

public class StreamExercise {
    public static void main(String[] args) {
        List<String> fruits = List.of("apple", "banana", "cherry", "date", "elderberry");
        List<String> result = fruits.stream()
            .filter(s -> s.length() >= 5)
            .map(String::toUpperCase)
            .sorted()
            .collect(Collectors.toList());
        System.out.println(result);
    }
}`,
    explanation:
      "filter()で文字数5以上を選別し、map()でtoUpperCase()を適用して大文字に変換、sorted()でアルファベット順にソート、最後にcollect(Collectors.toList())でリストに収集します。メソッド参照 String::toUpperCase はラムダ式 s -> s.toUpperCase() と同等です。",
  },
  {
    type: "code_writing",
    id: "19-cw-2",
    description:
      "整数リスト [1, 2, 3, 4, 5, 6, 7, 8, 9, 10] を使い、Collectors.partitioningBy() で偶数と奇数に分割し、それぞれのグループの合計を表示するプログラムを書いてください。出力は「偶数の合計: 30」「奇数の合計: 25」の形式にしてください。",
    starterCode: `import java.util.*;
import java.util.stream.*;

public class PartitionExercise {
    public static void main(String[] args) {
        List<Integer> numbers = List.of(1, 2, 3, 4, 5, 6, 7, 8, 9, 10);
        // ここにコードを書いてください

    }
}`,
    expectedOutput: "偶数の合計: 30\n奇数の合計: 25",
    keywords: ["partitioningBy", "stream", "collect", "summingInt"],
    sampleAnswer: `import java.util.*;
import java.util.stream.*;

public class PartitionExercise {
    public static void main(String[] args) {
        List<Integer> numbers = List.of(1, 2, 3, 4, 5, 6, 7, 8, 9, 10);
        Map<Boolean, Integer> result = numbers.stream()
            .collect(Collectors.partitioningBy(
                n -> n % 2 == 0,
                Collectors.summingInt(Integer::intValue)
            ));
        System.out.println("偶数の合計: " + result.get(true));
        System.out.println("奇数の合計: " + result.get(false));
    }
}`,
    explanation:
      "Collectors.partitioningBy() はPredicateに基づいて要素をtrue/falseの2グループに分割します。第2引数に下流コレクター Collectors.summingInt() を指定することで、各グループの合計を直接計算できます。戻り値は Map<Boolean, Integer> となり、get(true) で偶数グループ、get(false) で奇数グループの結果を取得できます。",
  },
  // ---- 以下、追加問題 ----
  {
    type: "multiple_choice",
    id: "19-mc-6",
    question:
      "次のコードの出力結果として正しいものはどれですか？\n```java\nStream.of(\"a\", \"b\", \"c\")\n    .peek(System.out::print)\n    .count();\n```",
    options: [
      "abc",
      "何も出力されない",
      "abc が出力されるかどうかは実装依存である",
      "コンパイルエラー",
    ],
    correctIndexes: [2],
    explanation:
      "Java 9以降、count()などの一部の終端操作では、ストリームのサイズが既知の場合にpeek()などの中間操作がスキップされる最適化が行われる可能性があります。Stream.of()で生成されたストリームはサイズが既知のSIZED特性を持つため、peekが実行されないことがあります。この動作は実装依存であり、Gold試験でも出題されるポイントです。",
  },
  {
    type: "multiple_choice",
    id: "19-mc-7",
    question:
      "次のコードの出力結果として正しいものはどれですか？\n```java\nOptional<String> opt = Optional.of(\"Hello\");\noptional.ifPresentOrElse(\n    v -> System.out.println(v),\n    () -> System.out.println(\"empty\")\n);\n```",
    options: [
      "Hello",
      "empty",
      "コンパイルエラー：変数名が間違っている",
      "NullPointerException が発生する",
    ],
    correctIndexes: [2],
    explanation:
      "変数名が opt で宣言されているのに、optional で参照しているためコンパイルエラーになります。正しくは opt.ifPresentOrElse(...) です。ifPresentOrElse() はJava 9で追加され、値がある場合はConsumerを、ない場合はRunnableを実行します。細部に注意を払うことが重要です。",
  },
  {
    type: "multiple_choice",
    id: "19-mc-8",
    question:
      "次のコードの出力結果として正しいものはどれですか？\n```java\nList<Integer> list = List.of(1, 2, 3, 4, 5);\nlist.stream()\n    .map(n -> n * 2)\n    .filter(n -> n > 6)\n    .findAny()\n    .ifPresent(System.out::println);\n```",
    options: [
      "8",
      "10",
      "8 または 10（順序は保証されない）",
      "8 が出力される（順次ストリームでは順序が保証される）",
    ],
    correctIndexes: [3],
    explanation:
      "順次ストリーム（sequential stream）では、findAny() は findFirst() と同じ結果を返します。map(n -> n * 2)の結果は[2,4,6,8,10]、filter(n -> n > 6)で[8,10]、findAny()は最初の要素8を返します。並列ストリームの場合のみ、findAny() はどの要素を返すか不定になります。",
  },
  {
    type: "multiple_choice",
    id: "19-mc-9",
    question:
      "次のコードはコンパイルできますか？\n```java\nStream<String> stream = Stream.of(\"a\", \"b\", \"c\");\nstream.forEach(System.out::println);\nstream.forEach(System.out::println);\n```",
    options: [
      "コンパイルでき、\"a b c\" が2回出力される",
      "コンパイルできるが、2回目のforEachでIllegalStateExceptionが発生する",
      "コンパイルエラー",
      "コンパイルでき、2回目は何も出力されない",
    ],
    correctIndexes: [1],
    explanation:
      "ストリームは一度だけ消費できます。最初のforEach()でストリームが消費された後、2回目のforEach()を呼ぶとIllegalStateExceptionがスローされます。「stream has already been operated upon or closed」というメッセージが表示されます。ストリームを再利用する場合は、新しいストリームを生成する必要があります。",
  },
  {
    type: "multiple_choice",
    id: "19-mc-10",
    question:
      "parallel streamに関する説明として正しいものをすべて選びなさい。",
    options: [
      "parallelStream() または stream().parallel() で作成できる",
      "forEachOrdered() を使えば並列でも要素の順序が保証される",
      "常に順次ストリームより高速になる",
      "reduce の結合関数は結合法則を満たす必要がある",
    ],
    correctIndexes: [0, 1, 3],
    explanation:
      "並列ストリームは parallelStream() や parallel() で作成できます。forEachOrdered() は順序を保証します。ただし、並列化のオーバーヘッドがあるため、小さなデータセットでは順次ストリームの方が速い場合があります。reduce の結合関数（BinaryOperator）は結合法則を満たさなければ、並列実行で不正確な結果になります。",
  },
  {
    type: "multiple_choice",
    id: "19-mc-11",
    question:
      "次のコードの出力結果として正しいものはどれですか？\n```java\nStream.iterate(1, n -> n <= 10, n -> n + 1)\n    .reduce(Integer::sum)\n    .ifPresent(System.out::println);\n```",
    options: ["55", "10", "Optional[55]", "コンパイルエラー"],
    correctIndexes: [0],
    explanation:
      "Java 9で追加された3引数のStream.iterate(seed, hasNext, next)は、hasNextがfalseになるまで要素を生成します。1から10までの整数を生成し、reduce(Integer::sum)で合計55を求めます。reduceの1引数版はOptionalを返すため、ifPresent()で値がある場合のみ出力します。",
  },
  {
    type: "multiple_choice",
    id: "19-mc-12",
    question:
      "次のコードの出力結果として正しいものはどれですか？\n```java\nMap<String, Long> result = Stream.of(\"a\", \"b\", \"a\", \"c\", \"b\", \"a\")\n    .collect(Collectors.groupingBy(\n        Function.identity(),\n        Collectors.counting()\n    ));\nSystem.out.println(result);\n```",
    options: [
      "{a=3, b=2, c=1}",
      "{a=3, b=2, c=1} の順序は保証されない",
      "[a=3, b=2, c=1]",
      "コンパイルエラー",
    ],
    correctIndexes: [1],
    explanation:
      "groupingBy()のデフォルトではHashMapが使用されるため、要素の順序は保証されません。Function.identity()は要素自身をキーとして返します。Collectors.counting()は各グループの要素数をカウントします。順序を保証したい場合は、3引数版のgroupingBy()でLinkedHashMapを指定します。",
  },
  {
    type: "multiple_choice",
    id: "19-mc-13",
    question:
      "次のコードの出力結果として正しいものはどれですか？\n```java\nOptional<Integer> result = Stream.<Integer>empty()\n    .reduce(Integer::sum);\nSystem.out.println(result.isPresent());\n\nint result2 = Stream.<Integer>empty()\n    .reduce(0, Integer::sum);\nSystem.out.println(result2);\n```",
    options: [
      "false\\n0",
      "true\\n0",
      "NullPointerException\\n0",
      "false\\nnull",
    ],
    correctIndexes: [0],
    explanation:
      "初期値なしのreduce()はOptionalを返します。空のストリームではOptional.empty()になるため、isPresent()はfalseです。初期値ありのreduce(0, Integer::sum)は空のストリームでも初期値0を返します。この違いはGold試験でよく問われます。",
  },
  {
    type: "fill_in_blank",
    id: "19-fb-4",
    description:
      "Stream.generate()を使って5つのランダムな整数を生成するコードを完成させてください。",
    code: `Stream.____(() -> new Random().nextInt(100))
    .____(5)
    .forEach(System.out::println);`,
    blanks: [
      { id: "b1", acceptedAnswers: ["generate"] },
      { id: "b2", acceptedAnswers: ["limit"] },
    ],
    explanation:
      "Stream.generate(Supplier)は無限ストリームを生成します。Supplierが毎回呼ばれて要素を生成します。limit(n)は最初のn個の要素に制限する中間操作で、無限ストリームを有限にするために使用します。limit()を忘れると無限ループになります。",
  },
  {
    type: "fill_in_blank",
    id: "19-fb-5",
    description:
      "Collectors.toMap()を使ってリストからMapを生成するコードを完成させてください。文字列をキー、その長さを値とします。",
    code: `List<String> words = List.of("Java", "Python", "Go");
Map<String, Integer> map = words.stream()
    .collect(Collectors.____(
        Function.____(),
        String::____
    ));
// {Java=4, Python=6, Go=2}`,
    blanks: [
      { id: "b1", acceptedAnswers: ["toMap"] },
      { id: "b2", acceptedAnswers: ["identity"] },
      { id: "b3", acceptedAnswers: ["length"] },
    ],
    explanation:
      "Collectors.toMap(keyMapper, valueMapper)はストリームの要素からMapを生成します。Function.identity()は要素自身を返す関数です。String::lengthは文字列の長さを返すメソッド参照です。キーが重複するとIllegalStateExceptionがスローされるため、重複がある場合は第3引数にマージ関数を指定する必要があります。",
  },
  {
    type: "fill_in_blank",
    id: "19-fb-6",
    description:
      "mapToIntを使ってオブジェクトのストリームからIntStreamに変換し、統計情報を取得するコードを完成させてください。",
    code: `List<String> words = List.of("Java", "Python", "Go", "Rust");
IntSummaryStatistics stats = words.stream()
    .____(String::length)
    .____();
System.out.println("平均: " + stats.getAverage());
System.out.println("最大: " + stats.getMax());`,
    blanks: [
      { id: "b1", acceptedAnswers: ["mapToInt"] },
      { id: "b2", acceptedAnswers: ["summaryStatistics"] },
    ],
    explanation:
      "mapToInt()はStream<T>をIntStreamに変換するメソッドです。summaryStatistics()はIntStreamの終端操作で、要素数・合計・最小値・最大値・平均を含むIntSummaryStatisticsオブジェクトを返します。一度のストリーム走査で複数の統計情報を取得できるため効率的です。",
  },
  {
    type: "fill_in_blank",
    id: "19-fb-7",
    description:
      "takeWhileを使って条件を満たす間だけ要素を取得するコードを完成させてください。",
    code: `List<Integer> numbers = List.of(2, 4, 6, 7, 8, 10);
List<Integer> result = numbers.stream()
    .____(n -> n % 2 == 0)
    .collect(Collectors.toList());
System.out.println(result); // [2, 4, 6]`,
    blanks: [
      { id: "b1", acceptedAnswers: ["takeWhile"] },
    ],
    explanation:
      "takeWhile()はJava 9で追加された中間操作で、条件がtrueの間だけ要素を取得し、falseになった時点で残りをすべてスキップします。順序付きストリームでは先頭から連続して条件を満たす要素を返します。対照的にdropWhile()は条件がtrueの間スキップし、falseになった時点から残りを返します。",
  },
  {
    type: "code_writing",
    id: "19-cw-3",
    description:
      "従業員リストを部署ごとにグループ化し、各部署の平均給与を計算するプログラムを書いてください。Employeeクラス（name, department, salary）を定義し、Collectors.groupingBy()とCollectors.averagingDouble()を使用してください。",
    starterCode: `import java.util.*;
import java.util.stream.*;

public class DepartmentSalary {
    record Employee(String name, String department, double salary) {}

    public static void main(String[] args) {
        List<Employee> employees = List.of(
            new Employee("田中", "開発", 500000),
            new Employee("佐藤", "開発", 600000),
            new Employee("鈴木", "営業", 450000),
            new Employee("高橋", "営業", 550000),
            new Employee("伊藤", "人事", 480000)
        );
        // ここにコードを書いてください

    }
}`,
    keywords: ["groupingBy", "averagingDouble", "collect", "forEach"],
    sampleAnswer: `import java.util.*;
import java.util.stream.*;

public class DepartmentSalary {
    record Employee(String name, String department, double salary) {}

    public static void main(String[] args) {
        List<Employee> employees = List.of(
            new Employee("田中", "開発", 500000),
            new Employee("佐藤", "開発", 600000),
            new Employee("鈴木", "営業", 450000),
            new Employee("高橋", "営業", 550000),
            new Employee("伊藤", "人事", 480000)
        );
        Map<String, Double> avgByDept = employees.stream()
            .collect(Collectors.groupingBy(
                Employee::department,
                Collectors.averagingDouble(Employee::salary)
            ));
        avgByDept.forEach((dept, avg) ->
            System.out.printf("%s部門の平均給与: %.0f円%n", dept, avg));
    }
}`,
    explanation:
      "Collectors.groupingBy()の第2引数に下流コレクターを指定することで、グループごとに集約処理を行えます。Collectors.averagingDouble()は各グループの平均を計算します。他にも summingDouble(), maxBy(), minBy(), mapping() などの下流コレクターが利用可能です。",
  },
  {
    type: "code_writing",
    id: "19-cw-4",
    description:
      "カスタムCollectorを使用して、整数ストリームの要素を奇数と偶数の文字列表現に分けて結合するプログラムを書いてください。Collector.of()を使い、結果は Map<String, String> で「偶数」→\"2, 4, 6\"、「奇数」→\"1, 3, 5\" のように返してください。",
    starterCode: `import java.util.*;
import java.util.stream.*;

public class CustomCollectorExercise {
    public static void main(String[] args) {
        List<Integer> numbers = List.of(1, 2, 3, 4, 5, 6);
        // ここにコードを書いてください

    }
}`,
    keywords: ["Collector.of", "supplier", "accumulator", "combiner", "finisher"],
    sampleAnswer: `import java.util.*;
import java.util.stream.*;

public class CustomCollectorExercise {
    public static void main(String[] args) {
        List<Integer> numbers = List.of(1, 2, 3, 4, 5, 6);
        Map<String, String> result = numbers.stream()
            .collect(Collectors.groupingBy(
                n -> n % 2 == 0 ? "偶数" : "奇数",
                Collectors.mapping(
                    String::valueOf,
                    Collectors.joining(", ")
                )
            ));
        System.out.println(result);
    }
}`,
    explanation:
      "Collectors.mapping()は要素を変換してから下流コレクターに渡す中間的なコレクターです。ここでは整数を文字列に変換してからjoining(\", \")で結合しています。Collector.of()を使ったカスタムCollectorも可能ですが、標準のCollectorsの組み合わせで実現できる場合はそちらが推奨されます。",
  },
  {
    type: "code_writing",
    id: "19-cw-5",
    description:
      "Stream.collect()の3引数版（supplier, accumulator, combiner）を使って、文字列ストリームの要素を StringBuilder に蓄積し、最終的にカンマ区切りの文字列を作成してください。Collectors は使用せずに実装してください。",
    starterCode: `import java.util.*;
import java.util.stream.*;

public class CollectThreeArgs {
    public static void main(String[] args) {
        List<String> items = List.of("Java", "Python", "Go", "Rust", "Kotlin");
        // ここに3引数のcollectを使って実装してください

    }
}`,
    keywords: ["collect", "StringBuilder", "supplier", "accumulator", "combiner"],
    sampleAnswer: `import java.util.*;
import java.util.stream.*;

public class CollectThreeArgs {
    public static void main(String[] args) {
        List<String> items = List.of("Java", "Python", "Go", "Rust", "Kotlin");
        String result = items.stream()
            .collect(
                StringBuilder::new,
                (sb, s) -> {
                    if (sb.length() > 0) sb.append(", ");
                    sb.append(s);
                },
                (sb1, sb2) -> {
                    if (sb1.length() > 0 && sb2.length() > 0) sb1.append(", ");
                    sb1.append(sb2);
                }
            ).toString();
        System.out.println(result); // Java, Python, Go, Rust, Kotlin
    }
}`,
    explanation:
      "collect()の3引数版は、supplier（可変コンテナの生成）、accumulator（要素の追加）、combiner（2つのコンテナの結合、並列処理用）を受け取ります。StringBuilderを可変コンテナとして使い、要素を蓄積します。combinerは並列ストリームの部分結果をマージする際に使用されます。通常はCollectors.joining()を使うべきですが、仕組みを理解するために重要です。",
  },
];
