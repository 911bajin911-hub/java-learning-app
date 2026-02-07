import { Chapter } from "@/types/lesson";

export const chapter15: Chapter = {
  id: 15,
  title: "コレクション基礎",
  phase: 2,
  description: "List, Set, Mapなどのコレクションフレームワークの基礎とIterator、Comparable/Comparator",
  sections: [
    {
      id: "15-1",
      title: "コレクションフレームワーク概要",
      content: `## コレクションフレームワーク概要

Javaのコレクションフレームワークは、データの集合を効率的に管理するためのインターフェースとクラスの体系です。
\`java.util\` パッケージに含まれており、配列よりも柔軟で機能豊富なデータ構造を提供します。

### コレクションフレームワークの階層構造

\`\`\`
Iterable<E>
  └── Collection<E>
        ├── List<E>          ← 順序あり、重複許可
        │     ├── ArrayList
        │     ├── LinkedList
        │     └── Vector
        ├── Set<E>           ← 順序なし、重複不可
        │     ├── HashSet
        │     ├── LinkedHashSet
        │     └── TreeSet（SortedSet）
        └── Queue<E>         ← FIFO（先入れ先出し）
              ├── LinkedList
              ├── PriorityQueue
              └── Deque（ArrayDeque）

Map<K,V>                    ← キーと値のペア（Collectionを継承しない）
  ├── HashMap
  ├── LinkedHashMap
  ├── TreeMap（SortedMap）
  └── Hashtable
\`\`\`

> **重要**: \`Map\` は \`Collection\` インターフェースを継承していません。しかし、コレクションフレームワークの一部として扱われます。

### Collection インターフェースの主要メソッド

\`\`\`java
Collection<String> col = new ArrayList<>();

// 要素の追加
col.add("A");
col.add("B");
col.add("C");

// サイズ取得
System.out.println(col.size());       // 3

// 要素の存在確認
System.out.println(col.contains("A")); // true
System.out.println(col.isEmpty());     // false

// 要素の削除
col.remove("B");
System.out.println(col);  // [A, C]

// 全要素の削除
col.clear();
System.out.println(col.isEmpty());  // true
\`\`\`

### 不変コレクションの生成（Java 9以降）

\`\`\`java
// List.of() で不変リストを生成
List<String> immutableList = List.of("A", "B", "C");
// immutableList.add("D");  // UnsupportedOperationException

// Set.of() で不変セットを生成
Set<Integer> immutableSet = Set.of(1, 2, 3);

// Map.of() で不変マップを生成
Map<String, Integer> immutableMap = Map.of("A", 1, "B", 2);

// Map.ofEntries() でエントリーから生成
Map<String, Integer> map = Map.ofEntries(
    Map.entry("key1", 100),
    Map.entry("key2", 200)
);
\`\`\`

> **試験ポイント**: \`List.of()\`, \`Set.of()\`, \`Map.of()\` で生成されたコレクションは不変（unmodifiable）です。\`null\` 要素を含めることもできず、含めようとすると \`NullPointerException\` がスローされます。`,
    },
    {
      id: "15-2",
      title: "List（ArrayList, LinkedList）",
      content: `## List（ArrayList, LinkedList）

\`List\` は要素の順序を保持し、重複した要素を格納できるコレクションです。
インデックス（0始まり）による要素へのアクセスが可能です。

### ArrayList

\`ArrayList\` は内部的に配列を使用しており、ランダムアクセスが高速です。もっとも一般的に使用される \`List\` 実装です。

\`\`\`java
// ArrayListの生成
List<String> list = new ArrayList<>();

// 要素の追加
list.add("Java");
list.add("Python");
list.add("JavaScript");
list.add("Java");  // 重複要素も追加可能

// インデックスを指定して追加
list.add(1, "C++");  // インデックス1の位置に挿入

System.out.println(list);  // [Java, C++, Python, JavaScript, Java]

// インデックスによるアクセス
String first = list.get(0);       // "Java"
String second = list.get(1);      // "C++"

// 要素の置換
list.set(1, "Go");
System.out.println(list);  // [Java, Go, Python, JavaScript, Java]

// 要素の検索
int index = list.indexOf("Java");      // 0（最初に見つかったインデックス）
int lastIndex = list.lastIndexOf("Java"); // 4（最後に見つかったインデックス）
boolean exists = list.contains("Go");  // true

// 要素の削除
list.remove("Java");     // 最初の"Java"のみ削除
list.remove(0);          // インデックス0の要素を削除

// サブリスト
List<String> subList = list.subList(0, 2);  // インデックス0〜1のサブリスト
\`\`\`

### LinkedList

\`LinkedList\` は双方向連結リストで実装されており、先頭・末尾への挿入・削除が高速です。
\`List\` と \`Deque\` の両方のインターフェースを実装しています。

\`\`\`java
LinkedList<String> linked = new LinkedList<>();
linked.add("B");
linked.add("C");

// 先頭・末尾への操作（Dequeインターフェースのメソッド）
linked.addFirst("A");     // 先頭に追加
linked.addLast("D");      // 末尾に追加

System.out.println(linked);          // [A, B, C, D]
System.out.println(linked.getFirst()); // "A"
System.out.println(linked.getLast());  // "D"

linked.removeFirst();  // 先頭を削除
linked.removeLast();   // 末尾を削除
System.out.println(linked);  // [B, C]

// peek / poll（nullを返す安全なメソッド）
System.out.println(linked.peek());      // "B"（先頭を取得、削除しない）
System.out.println(linked.poll());      // "B"（先頭を取得して削除）
System.out.println(linked.peekLast());  // "C"
\`\`\`

### ArrayList vs LinkedList の比較

| 操作 | ArrayList | LinkedList |
|:---|:---|:---|
| ランダムアクセス（get） | O(1) 高速 | O(n) 低速 |
| 末尾への追加（add） | O(1) ※ | O(1) |
| 先頭への追加 | O(n) 低速 | O(1) 高速 |
| 中間への挿入・削除 | O(n) | O(n) ※要素の探索が必要 |
| メモリ効率 | 良い | ノード分のオーバーヘッドあり |

※ ArrayList の末尾追加は、内部配列の拡張が必要な場合は O(n)

### List のソート

\`\`\`java
List<Integer> numbers = new ArrayList<>(List.of(3, 1, 4, 1, 5, 9, 2, 6));

// 自然順序でソート
Collections.sort(numbers);
System.out.println(numbers);  // [1, 1, 2, 3, 4, 5, 6, 9]

// List.sort() メソッド（Java 8以降）
numbers.sort(Comparator.reverseOrder());
System.out.println(numbers);  // [9, 6, 5, 4, 3, 2, 1, 1]

// 文字列のソート
List<String> words = new ArrayList<>(List.of("banana", "apple", "cherry"));
Collections.sort(words);
System.out.println(words);  // [apple, banana, cherry]
\`\`\`

### remove() の注意点

\`\`\`java
List<Integer> nums = new ArrayList<>(List.of(1, 2, 3));

// remove(int index) と remove(Object o) のあいまいさ
nums.remove(1);              // インデックス1の要素を削除 → [1, 3]
nums.remove(Integer.valueOf(1));  // 値 1 を削除 → [3]
\`\`\`

> **試験ポイント**: \`List<Integer>\` で \`remove(1)\` を呼ぶとインデックス1の要素が削除されます。値として1を削除したい場合は \`remove(Integer.valueOf(1))\` を使います。`,
    },
    {
      id: "15-3",
      title: "Set（HashSet, TreeSet）",
      content: `## Set（HashSet, TreeSet）

\`Set\` は重複した要素を含まないコレクションです。数学における「集合」の概念に対応しています。
要素の一意性は \`equals()\` メソッドと \`hashCode()\` メソッドによって判定されます。

### HashSet

\`HashSet\` はハッシュテーブルによる実装で、要素の追加・削除・検索がすべて O(1) で行えます。
ただし、要素の順序は保証されません。

\`\`\`java
Set<String> set = new HashSet<>();

// 要素の追加
set.add("Java");
set.add("Python");
set.add("JavaScript");
set.add("Java");  // 重複は追加されない（addはfalseを返す）

System.out.println(set.size());  // 3
System.out.println(set);         // 順序は不定（例: [Java, JavaScript, Python]）

// 要素の存在確認
System.out.println(set.contains("Java"));    // true
System.out.println(set.contains("Ruby"));    // false

// 要素の削除
set.remove("Python");
System.out.println(set);  // [Java, JavaScript]（順序不定）

// 繰り返し処理
for (String lang : set) {
    System.out.println(lang);
}
\`\`\`

### LinkedHashSet

\`LinkedHashSet\` は \`HashSet\` に挿入順序の保持機能を追加したものです。

\`\`\`java
Set<String> linkedSet = new LinkedHashSet<>();
linkedSet.add("C");
linkedSet.add("A");
linkedSet.add("B");

// 挿入順序が保持される
System.out.println(linkedSet);  // [C, A, B]
\`\`\`

### TreeSet

\`TreeSet\` は赤黒木（Red-Black Tree）による実装で、要素が自然順序（または指定したComparator）でソートされます。
\`SortedSet\` および \`NavigableSet\` インターフェースを実装しています。

\`\`\`java
Set<Integer> treeSet = new TreeSet<>();
treeSet.add(30);
treeSet.add(10);
treeSet.add(20);
treeSet.add(50);
treeSet.add(40);

// 要素は自動的にソートされる
System.out.println(treeSet);  // [10, 20, 30, 40, 50]

// NavigableSet のメソッド
TreeSet<Integer> navSet = new TreeSet<>(treeSet);
System.out.println(navSet.first());       // 10（最小値）
System.out.println(navSet.last());        // 50（最大値）
System.out.println(navSet.lower(30));     // 20（30未満の最大値）
System.out.println(navSet.higher(30));    // 40（30超の最小値）
System.out.println(navSet.floor(30));     // 30（30以下の最大値）
System.out.println(navSet.ceiling(30));   // 30（30以上の最小値）

// サブセット
System.out.println(navSet.headSet(30));       // [10, 20]（30未満）
System.out.println(navSet.tailSet(30));       // [30, 40, 50]（30以上）
System.out.println(navSet.subSet(20, 40));    // [20, 30]（20以上40未満）
System.out.println(navSet.subSet(20, true, 40, true)); // [20, 30, 40]（両端含む）
\`\`\`

### 集合演算

\`\`\`java
Set<Integer> setA = new HashSet<>(Set.of(1, 2, 3, 4, 5));
Set<Integer> setB = new HashSet<>(Set.of(3, 4, 5, 6, 7));

// 和集合（Union）
Set<Integer> union = new HashSet<>(setA);
union.addAll(setB);
System.out.println(union);  // [1, 2, 3, 4, 5, 6, 7]

// 積集合（Intersection）
Set<Integer> intersection = new HashSet<>(setA);
intersection.retainAll(setB);
System.out.println(intersection);  // [3, 4, 5]

// 差集合（Difference）
Set<Integer> difference = new HashSet<>(setA);
difference.removeAll(setB);
System.out.println(difference);  // [1, 2]
\`\`\`

### equals() と hashCode() の契約

カスタムクラスを \`Set\` に格納する場合、\`equals()\` と \`hashCode()\` を正しくオーバーライドする必要があります。

\`\`\`java
public class Student {
    private String name;
    private int id;

    public Student(String name, int id) {
        this.name = name;
        this.id = id;
    }

    @Override
    public boolean equals(Object o) {
        if (this == o) return true;
        if (o == null || getClass() != o.getClass()) return false;
        Student student = (Student) o;
        return id == student.id && Objects.equals(name, student.name);
    }

    @Override
    public int hashCode() {
        return Objects.hash(name, id);
    }
}
\`\`\`

> **試験ポイント**: \`equals()\` が \`true\` を返す2つのオブジェクトは、同じ \`hashCode()\` を返さなければなりません。逆に、同じ \`hashCode()\` でも \`equals()\` が \`false\` であることは許容されます（ハッシュ衝突）。\`TreeSet\` に格納する要素は \`Comparable\` を実装しているか、\`Comparator\` を指定する必要があります。`,
    },
    {
      id: "15-4",
      title: "Map（HashMap, TreeMap）",
      content: `## Map（HashMap, TreeMap）

\`Map\` はキーと値のペアを格納するデータ構造です。各キーは一意であり、1つのキーに対して1つの値が関連付けられます。
\`Map\` は \`Collection\` インターフェースを継承していませんが、コレクションフレームワークの重要な構成要素です。

### HashMap

\`HashMap\` はハッシュテーブルによる実装で、キーの追加・削除・検索が O(1) で行えます。
キーの順序は保証されません。

\`\`\`java
Map<String, Integer> map = new HashMap<>();

// 要素の追加
map.put("Java", 1995);
map.put("Python", 1991);
map.put("JavaScript", 1995);

// 値の取得
System.out.println(map.get("Java"));      // 1995
System.out.println(map.get("Ruby"));      // null（キーが存在しない）

// getOrDefault（キーが存在しない場合のデフォルト値）
System.out.println(map.getOrDefault("Ruby", 0));  // 0

// 要素の存在確認
System.out.println(map.containsKey("Java"));     // true
System.out.println(map.containsValue(1995));     // true

// 要素の削除
map.remove("Python");

// サイズ
System.out.println(map.size());  // 2

// キーが存在する場合のみ上書き
map.put("Java", 2000);  // 上書きされる（既存のキー）
System.out.println(map.get("Java"));  // 2000
\`\`\`

### putIfAbsent と computeIfAbsent

\`\`\`java
Map<String, Integer> scores = new HashMap<>();
scores.put("Alice", 90);

// putIfAbsent: キーが存在しない場合のみ追加
scores.putIfAbsent("Alice", 100);  // 既にあるので追加されない
scores.putIfAbsent("Bob", 80);     // 存在しないので追加される
System.out.println(scores);  // {Alice=90, Bob=80}

// computeIfAbsent: キーが存在しない場合に関数で値を計算
Map<String, List<String>> groups = new HashMap<>();
groups.computeIfAbsent("team1", k -> new ArrayList<>()).add("Alice");
groups.computeIfAbsent("team1", k -> new ArrayList<>()).add("Bob");
System.out.println(groups);  // {team1=[Alice, Bob]}

// computeIfPresent: キーが存在する場合に値を更新
scores.computeIfPresent("Alice", (key, val) -> val + 10);
System.out.println(scores.get("Alice"));  // 100

// merge: キーが存在する場合はマージ関数で結合、存在しない場合は新規追加
scores.merge("Alice", 5, Integer::sum);  // 100 + 5 = 105
scores.merge("Charlie", 70, Integer::sum);  // 新規追加: 70
\`\`\`

### Map の繰り返し処理

\`\`\`java
Map<String, Integer> map = Map.of("A", 1, "B", 2, "C", 3);

// entrySet() による繰り返し（最も一般的）
for (Map.Entry<String, Integer> entry : map.entrySet()) {
    System.out.println(entry.getKey() + " = " + entry.getValue());
}

// keySet() でキーだけ取得
for (String key : map.keySet()) {
    System.out.println(key);
}

// values() で値だけ取得
for (Integer value : map.values()) {
    System.out.println(value);
}

// forEach（Java 8以降）
map.forEach((key, value) -> System.out.println(key + " -> " + value));
\`\`\`

### LinkedHashMap

\`LinkedHashMap\` は挿入順序を保持する \`Map\` 実装です。

\`\`\`java
Map<String, Integer> linkedMap = new LinkedHashMap<>();
linkedMap.put("C", 3);
linkedMap.put("A", 1);
linkedMap.put("B", 2);
System.out.println(linkedMap);  // {C=3, A=1, B=2}（挿入順序を保持）
\`\`\`

### TreeMap

\`TreeMap\` はキーが自然順序（または指定した \`Comparator\`）でソートされる \`Map\` 実装です。

\`\`\`java
TreeMap<String, Integer> treeMap = new TreeMap<>();
treeMap.put("Banana", 2);
treeMap.put("Apple", 1);
treeMap.put("Cherry", 3);

System.out.println(treeMap);             // {Apple=1, Banana=2, Cherry=3}
System.out.println(treeMap.firstKey());  // "Apple"
System.out.println(treeMap.lastKey());   // "Cherry"

// ナビゲーションメソッド
System.out.println(treeMap.lowerKey("Banana"));    // "Apple"
System.out.println(treeMap.higherKey("Banana"));   // "Cherry"
System.out.println(treeMap.headMap("Cherry"));     // {Apple=1, Banana=2}
System.out.println(treeMap.tailMap("Banana"));     // {Banana=2, Cherry=3}
\`\`\`

> **試験ポイント**: \`HashMap\` は \`null\` キーを1つだけ許可しますが、\`TreeMap\` は \`null\` キーを許可しません（\`NullPointerException\` が発生）。\`Hashtable\` は \`null\` キーも \`null\` 値も許可しません。`,
    },
    {
      id: "15-5",
      title: "IteratorとComparable/Comparator",
      content: `## IteratorとComparable/Comparator

コレクションを効率的に走査するための \`Iterator\` と、要素の順序を定義するための \`Comparable\`・\`Comparator\` は、
コレクションフレームワークの重要な構成要素です。

### Iterator

\`Iterator\` はコレクションの要素を順番に取り出すためのインターフェースです。

\`\`\`java
List<String> list = new ArrayList<>(List.of("A", "B", "C", "D"));

// Iterator の取得と使用
Iterator<String> it = list.iterator();
while (it.hasNext()) {
    String element = it.next();
    System.out.println(element);
}

// Iterator を使った安全な要素削除
Iterator<String> it2 = list.iterator();
while (it2.hasNext()) {
    String element = it2.next();
    if (element.equals("B")) {
        it2.remove();  // 安全に要素を削除
    }
}
System.out.println(list);  // [A, C, D]
\`\`\`

### ConcurrentModificationException

拡張for文やforEach中にコレクションを変更すると \`ConcurrentModificationException\` が発生します。

\`\`\`java
List<String> list = new ArrayList<>(List.of("A", "B", "C"));

// 拡張for文中の変更は例外が発生する
// for (String s : list) {
//     if (s.equals("B")) {
//         list.remove(s);  // ConcurrentModificationException!
//     }
// }

// 安全な方法1: Iterator を使う
Iterator<String> it = list.iterator();
while (it.hasNext()) {
    if (it.next().equals("B")) {
        it.remove();  // OK
    }
}

// 安全な方法2: removeIf を使う（Java 8以降）
list.removeIf(s -> s.equals("B"));
\`\`\`

### ListIterator

\`ListIterator\` は \`List\` 専用のイテレータで、双方向の走査と要素の追加・置換が可能です。

\`\`\`java
List<String> list = new ArrayList<>(List.of("A", "B", "C"));

ListIterator<String> lit = list.listIterator();

// 前方向への走査
while (lit.hasNext()) {
    int index = lit.nextIndex();
    String element = lit.next();
    System.out.println(index + ": " + element);
}

// 逆方向への走査
while (lit.hasPrevious()) {
    int index = lit.previousIndex();
    String element = lit.previous();
    System.out.println(index + ": " + element);
}

// 要素の置換と追加
ListIterator<String> lit2 = list.listIterator();
while (lit2.hasNext()) {
    String element = lit2.next();
    if (element.equals("B")) {
        lit2.set("BB");   // 要素の置換
        lit2.add("B2");   // 現在位置の後に追加
    }
}
System.out.println(list);  // [A, BB, B2, C]
\`\`\`

### Comparable インターフェース

\`Comparable<T>\` は自然順序（natural ordering）を定義するインターフェースです。
クラス自体にソート基準を持たせる場合に使います。

\`\`\`java
public class Employee implements Comparable<Employee> {
    private String name;
    private int salary;

    public Employee(String name, int salary) {
        this.name = name;
        this.salary = salary;
    }

    // 給与の昇順で自然順序を定義
    @Override
    public int compareTo(Employee other) {
        return Integer.compare(this.salary, other.salary);
        // 負の値: this < other
        // 0:      this == other
        // 正の値: this > other
    }

    @Override
    public String toString() {
        return name + "(" + salary + ")";
    }
}

// 使用例
List<Employee> employees = new ArrayList<>();
employees.add(new Employee("田中", 500000));
employees.add(new Employee("鈴木", 300000));
employees.add(new Employee("佐藤", 400000));

Collections.sort(employees);  // Comparable の compareTo で比較
System.out.println(employees);
// [鈴木(300000), 佐藤(400000), 田中(500000)]
\`\`\`

### Comparator インターフェース

\`Comparator<T>\` は外部からソート基準を指定するインターフェースです。
複数のソート基準を切り替えたい場合や、既存クラスの自然順序と異なる順序でソートしたい場合に使います。

\`\`\`java
// 名前順の Comparator
Comparator<Employee> byName = (e1, e2) -> e1.getName().compareTo(e2.getName());

// 給与の降順の Comparator
Comparator<Employee> bySalaryDesc = (e1, e2) -> Integer.compare(e2.getSalary(), e1.getSalary());

// Comparator のファクトリメソッド（Java 8以降）
Comparator<Employee> byNameComparing = Comparator.comparing(Employee::getName);
Comparator<Employee> bySalaryReversed = Comparator.comparing(Employee::getSalary).reversed();

// 複数条件でのソート（thenComparing）
Comparator<Employee> byDeptThenSalary = Comparator
    .comparing(Employee::getDepartment)
    .thenComparing(Employee::getSalary)
    .thenComparing(Employee::getName);

// null を考慮したソート
Comparator<Employee> nullSafe = Comparator.nullsFirst(
    Comparator.comparing(Employee::getName)
);

// 使用例
List<Employee> list = new ArrayList<>(employees);
list.sort(byNameComparing);
System.out.println(list);  // 名前順でソート
\`\`\`

> **試験ポイント**: \`Comparable\` は \`compareTo()\` メソッドを1つ持ち、クラス内に自然順序を定義します。\`Comparator\` は \`compare()\` メソッドを持ち、外部からソート基準を提供します。\`TreeSet\` や \`TreeMap\` に格納する要素は、\`Comparable\` を実装しているか、コンストラクタで \`Comparator\` を指定する必要があります。`,
    },
  ],
};
