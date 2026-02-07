import { Exercise } from "@/types/exercise";

export const chapter6Exercises: Exercise[] = [
  {
    type: "multiple_choice",
    id: "6-mc-1",
    question:
      "次のコードの出力結果は何ですか？\n```java\nint[] arr = new int[3];\nSystem.out.println(arr[0]);\n```",
    options: ["null", "0", "コンパイルエラー", "ArrayIndexOutOfBoundsException"],
    correctIndexes: [1],
    explanation:
      "int型配列を `new` で生成すると、各要素はデフォルト値で初期化されます。int型のデフォルト値は 0 です。参照型は null、boolean は false、double は 0.0 がデフォルト値です。",
  },
  {
    type: "multiple_choice",
    id: "6-mc-2",
    question:
      "次のコードの出力結果は何ですか？\n```java\nint[] a = {1, 2, 3};\nint[] b = a;\nb[0] = 99;\nSystem.out.println(a[0]);\n```",
    options: ["1", "99", "0", "コンパイルエラー"],
    correctIndexes: [1],
    explanation:
      "配列は参照型です。`int[] b = a` は配列の参照（アドレス）をコピーするため、`a` と `b` は同じ配列オブジェクトを指します。`b[0] = 99` で変更すると `a[0]` も 99 になります。独立したコピーを作るには `Arrays.copyOf()` や `clone()` を使います。",
  },
  {
    type: "multiple_choice",
    id: "6-mc-3",
    question:
      "次のうち、配列の宣言として正しいものをすべて選んでください。",
    options: [
      "int[] arr = new int[5];",
      "int arr[] = new int[5];",
      "int[] arr = new int[]{1, 2, 3};",
      "int[] arr = new int[3]{1, 2, 3};",
    ],
    correctIndexes: [0, 1, 2],
    explanation:
      "Javaでは `int[] arr` と `int arr[]` の両方の宣言が可能です（前者が推奨）。`new int[]{1, 2, 3}` は要素を指定して初期化する正しい構文です。`new int[3]{1, 2, 3}` はサイズと初期値を同時に指定できないためコンパイルエラーです。",
  },
  {
    type: "multiple_choice",
    id: "6-mc-4",
    question:
      "次のコードの出力結果は何ですか？\n```java\nint[][] matrix = {{1, 2}, {3, 4, 5}, {6}};\nSystem.out.println(matrix[1][2]);\nSystem.out.println(matrix.length);\n```",
    options: [
      "5 と 3",
      "4 と 3",
      "5 と 2",
      "ArrayIndexOutOfBoundsException",
    ],
    correctIndexes: [0],
    explanation:
      "Javaの多次元配列はジャグ配列（各行の長さが異なってよい）です。`matrix[1]` は `{3, 4, 5}` で、そのインデックス 2 の要素は 5 です。`matrix.length` は行数の 3 です。各行の長さは異なっても問題ありません。",
  },
  {
    type: "multiple_choice",
    id: "6-mc-5",
    question:
      "`Arrays.sort()` メソッドについて正しい記述はどれですか？（すべて選択）",
    options: [
      "配列を昇順にソートする",
      "元の配列を変更する（破壊的操作）",
      "新しいソート済み配列を返す",
      "プリミティブ型配列にも使用できる",
    ],
    correctIndexes: [0, 1, 3],
    explanation:
      "`Arrays.sort()` は配列を昇順にソートし、元の配列自体を変更します（破壊的操作）。新しい配列を返すのではなく、戻り値は void です。int[], double[], String[] などプリミティブ型配列と参照型配列の両方で使用できます。使用するには `import java.util.Arrays;` が必要です。",
  },
  {
    type: "fill_in_blank",
    id: "6-fb-1",
    description:
      "Arraysクラスを使って配列のコピーを作成するコードを完成させてください。",
    code: `import java.util.Arrays;

int[] original = {1, 2, 3, 4, 5};
int[] copy = Arrays.____(original, original.____);`,
    blanks: [
      { id: "b1", acceptedAnswers: ["copyOf"] },
      { id: "b2", acceptedAnswers: ["length"] },
    ],
    explanation:
      "`Arrays.copyOf(元の配列, 新しい長さ)` は配列のコピーを作成します。`original.length` で元の配列と同じ長さのコピーを作ります。新しい長さを元より大きくすると拡張され、デフォルト値で埋められます。小さくすると切り詰められます。",
  },
  {
    type: "fill_in_blank",
    id: "6-fb-2",
    description:
      "Arraysクラスを使って2つの配列の内容が等しいか比較するコードを完成させてください。",
    code: `import java.util.Arrays;

int[] a = {1, 2, 3};
int[] b = {1, 2, 3};
boolean same = Arrays.____(a, b);
System.out.println(same);`,
    blanks: [
      { id: "b1", acceptedAnswers: ["equals"] },
    ],
    explanation:
      "`Arrays.equals(a, b)` は2つの配列の長さと全要素が等しいかを比較します。配列の `==` は参照の比較（同じオブジェクトかどうか）であり、内容の比較にはなりません。`a.equals(b)` も参照比較になるため、必ず `Arrays.equals()` を使います。",
  },
  {
    type: "fill_in_blank",
    id: "6-fb-3",
    description:
      "二次元配列を宣言し、2行3列の行列を初期化するコードを完成させてください。",
    code: `int[][] matrix = ____ int[____][____];
matrix[0][0] = 1;
matrix[0][1] = 2;
matrix[0][2] = 3;
matrix[1][0] = 4;
matrix[1][1] = 5;
matrix[1][2] = 6;`,
    blanks: [
      { id: "b1", acceptedAnswers: ["new"] },
      { id: "b2", acceptedAnswers: ["2"] },
      { id: "b3", acceptedAnswers: ["3"] },
    ],
    explanation:
      "二次元配列は `new int[行数][列数]` で生成します。`new int[2][3]` で2行3列の二次元配列が作成され、全要素が 0 で初期化されます。最初の次元（行数）は必須ですが、2次元目は省略して後から各行を個別に作成することもできます。",
  },
  {
    type: "code_writing",
    id: "6-cw-1",
    description:
      "int型配列の最大値と最小値を求めるプログラムを書いてください。ループを使って実装し、Arrays.sortは使用しないでください。配列は {34, -12, 56, 7, 89, -3, 45} を使用してください。",
    starterCode: `public class MinMax {
    public static void main(String[] args) {
        int[] arr = {34, -12, 56, 7, 89, -3, 45};
        // ここにコードを書いてください

    }
}`,
    expectedOutput: "Max: 89\nMin: -12",
    keywords: ["for", "if", "Math", "length"],
    sampleAnswer: `public class MinMax {
    public static void main(String[] args) {
        int[] arr = {34, -12, 56, 7, 89, -3, 45};
        int max = arr[0];
        int min = arr[0];
        for (int i = 1; i < arr.length; i++) {
            if (arr[i] > max) {
                max = arr[i];
            }
            if (arr[i] < min) {
                min = arr[i];
            }
        }
        System.out.println("Max: " + max);
        System.out.println("Min: " + min);
    }
}`,
    explanation:
      "最大値・最小値を求めるアルゴリズムでは、最初の要素を初期値として設定し、2番目以降の要素と比較していきます。`arr.length` で配列の長さを取得できます。初期値を 0 や `Integer.MIN_VALUE` にするよりも、配列の最初の要素を使う方が安全です。",
  },
  {
    type: "code_writing",
    id: "6-cw-2",
    description:
      "二次元配列（3x3の行列）の全要素を行ごとにスペース区切りで出力するプログラムを書いてください。各行の末尾には余分なスペースを入れないこと。\n出力例：\n```\n1 2 3\n4 5 6\n7 8 9\n```",
    starterCode: `public class MatrixPrint {
    public static void main(String[] args) {
        int[][] matrix = {
            {1, 2, 3},
            {4, 5, 6},
            {7, 8, 9}
        };
        // ここにコードを書いてください

    }
}`,
    expectedOutput: "1 2 3\n4 5 6\n7 8 9",
    keywords: ["for", "System.out.print", "System.out.println", "length"],
    sampleAnswer: `public class MatrixPrint {
    public static void main(String[] args) {
        int[][] matrix = {
            {1, 2, 3},
            {4, 5, 6},
            {7, 8, 9}
        };
        for (int i = 0; i < matrix.length; i++) {
            for (int j = 0; j < matrix[i].length; j++) {
                if (j > 0) {
                    System.out.print(" ");
                }
                System.out.print(matrix[i][j]);
            }
            System.out.println();
        }
    }
}`,
    explanation:
      "二次元配列では `matrix.length` が行数、`matrix[i].length` が i 行目の列数を返します。行末に余分なスペースを入れないためには、最初の要素以外の前にスペースを出力する方法が有効です。`System.out.println()` で各行の末尾で改行します。",
  },
  // ===== ここから追加問題（15問） =====
  {
    type: "multiple_choice",
    id: "6-mc-6",
    question:
      "次のコードの出力結果は何ですか？\n```java\nint[] arr = {10, 20, 30};\nSystem.out.println(arr.length);\nSystem.out.println(arr[arr.length]);\n```",
    options: [
      "3 と 30",
      "3 のあと ArrayIndexOutOfBoundsException",
      "コンパイルエラー",
      "3 と null",
    ],
    correctIndexes: [1],
    explanation:
      "`arr.length` は 3 を返し正常に出力されます。しかし `arr[arr.length]` は `arr[3]` となり、配列のインデックスは 0〜2 なので `ArrayIndexOutOfBoundsException` が発生します。配列の最後の要素にアクセスするには `arr[arr.length - 1]` を使います。これは非常によくあるバグで、Java認定試験でも頻出です。",
  },
  {
    type: "multiple_choice",
    id: "6-mc-7",
    question:
      "次のコードの出力結果は何ですか？\n```java\nString[] arr = new String[3];\narr[0] = \"Hello\";\nSystem.out.println(arr[0]);\nSystem.out.println(arr[1]);\nSystem.out.println(arr[1] == null);\n```",
    options: [
      "Hello, null, true",
      "Hello, \"\", false",
      "Hello, 0, false",
      "コンパイルエラー",
    ],
    correctIndexes: [0],
    explanation:
      "参照型（String等）配列の要素は `null` で初期化されます。`arr[0]` は \"Hello\" が代入されていますが、`arr[1]` は未代入のため `null` です。`System.out.println(null)` は文字列 \"null\" を出力し、`arr[1] == null` は true になります。プリミティブ型は 0/false/0.0 で、参照型は null で初期化されるという違いを覚えてください。",
  },
  {
    type: "multiple_choice",
    id: "6-mc-8",
    question:
      "次のコードの出力結果は何ですか？\n```java\nint[] arr = {5, 3, 8, 1, 9};\njava.util.Arrays.sort(arr, 1, 4);\nSystem.out.println(java.util.Arrays.toString(arr));\n```",
    options: [
      "[1, 3, 5, 8, 9]",
      "[5, 1, 3, 8, 9]",
      "[5, 3, 8, 1, 9]",
      "コンパイルエラー",
    ],
    correctIndexes: [1],
    explanation:
      "`Arrays.sort(arr, fromIndex, toIndex)` は配列の一部（fromIndex から toIndex-1 まで）のみをソートします。`sort(arr, 1, 4)` はインデックス 1, 2, 3 の要素 {3, 8, 1} を昇順ソートして {1, 3, 8} にします。インデックス 0 の 5 とインデックス 4 の 9 は変更されません。結果は [5, 1, 3, 8, 9] です。",
  },
  {
    type: "multiple_choice",
    id: "6-mc-9",
    question:
      "次のコードの出力結果は何ですか？\n```java\nint[] original = {1, 2, 3, 4, 5};\nint[] copy = java.util.Arrays.copyOf(original, 3);\nSystem.out.println(java.util.Arrays.toString(copy));\n```",
    options: [
      "[1, 2, 3, 4, 5]",
      "[1, 2, 3]",
      "[1, 2, 3, 0, 0]",
      "ArrayIndexOutOfBoundsException",
    ],
    correctIndexes: [1],
    explanation:
      "`Arrays.copyOf(original, newLength)` は新しい長さを指定してコピーを作成します。newLength が元の長さより小さい場合、先頭から指定された長さ分だけがコピーされます。ここでは長さ 3 を指定しているため、最初の3要素 [1, 2, 3] のみがコピーされます。逆に元より長い場合は、余分な要素がデフォルト値で埋められます。",
  },
  {
    type: "multiple_choice",
    id: "6-mc-10",
    question:
      "次のコードの出力結果は何ですか？\n```java\nint[] a = {1, 2, 3};\nint[] b = {1, 2, 3};\nSystem.out.println(a == b);\nSystem.out.println(a.equals(b));\nSystem.out.println(java.util.Arrays.equals(a, b));\n```",
    options: [
      "false, false, true",
      "true, true, true",
      "false, true, true",
      "false, false, false",
    ],
    correctIndexes: [0],
    explanation:
      "`a == b` は参照比較で、異なるオブジェクトなので false。`a.equals(b)` は配列の場合 Object.equals() が呼ばれ参照比較になるため false。`Arrays.equals(a, b)` のみが要素の内容を比較し true を返します。配列の内容比較には必ず `Arrays.equals()` を使う必要があります。これは Java 認定試験の頻出ポイントです。",
  },
  {
    type: "multiple_choice",
    id: "6-mc-11",
    question:
      "次のコードの出力結果は何ですか？\n```java\nint[][] arr = new int[3][];\narr[0] = new int[]{1, 2};\narr[1] = new int[]{3, 4, 5};\narr[2] = new int[]{6};\nSystem.out.println(arr[1].length);\nSystem.out.println(arr[2][0]);\n```",
    options: [
      "3 と 6",
      "2 と 6",
      "3 と 0",
      "NullPointerException",
    ],
    correctIndexes: [0],
    explanation:
      "Javaの多次元配列は「配列の配列」であり、各行の長さは独立して設定できます（ジャグ配列）。`new int[3][]` で3行分の参照が作られ、各行は後から個別に作成されます。`arr[1]` は {3, 4, 5} なのでlengthは 3。`arr[2]` は {6} なので `arr[2][0]` は 6 です。",
  },
  {
    type: "multiple_choice",
    id: "6-mc-12",
    question:
      "次のコードの出力結果は何ですか？\n```java\nint[] arr = {5, 2, 8, 1, 9};\nint[] sorted = arr.clone();\njava.util.Arrays.sort(sorted);\nSystem.out.println(arr[0]);\nSystem.out.println(sorted[0]);\n```",
    options: [
      "5 と 1",
      "1 と 1",
      "5 と 5",
      "コンパイルエラー",
    ],
    correctIndexes: [0],
    explanation:
      "`arr.clone()` は配列の浅いコピー（shallow copy）を作成します。`sorted` は `arr` とは別のオブジェクトなので、`sorted` をソートしても `arr` は影響を受けません。`arr[0]` は元のまま 5 で、`sorted[0]` はソート後の最小値 1 です。clone() は配列のコピーを作る簡単な方法ですが、要素が参照型の場合は浅いコピーに注意が必要です。",
  },
  {
    type: "multiple_choice",
    id: "6-mc-13",
    question:
      "次のコードの出力結果は何ですか？\n```java\nint[] arr = {3, 1, 4, 1, 5};\njava.util.Arrays.sort(arr);\nint idx = java.util.Arrays.binarySearch(arr, 4);\nSystem.out.println(idx);\n```",
    options: ["2", "3", "-1", "0"],
    correctIndexes: [1],
    explanation:
      "`Arrays.binarySearch()` はソート済み配列で二分探索を行い、見つかった要素のインデックスを返します。ソート後の配列は {1, 1, 3, 4, 5} です。4 はインデックス 3 にあるため、3 が返されます。重要：`binarySearch()` を使う前に配列がソート済みでなければ、結果は未定義です。ソートせずに使用した場合、正しい結果が返されない可能性があります。",
  },
  {
    type: "fill_in_blank",
    id: "6-fb-4",
    description:
      "System.arraycopyを使って配列の一部を別の配列にコピーするコードを完成させてください。srcのインデックス2から3要素をdstのインデックス0にコピーします。",
    code: `int[] src = {10, 20, 30, 40, 50};
int[] dst = new int[3];
System.____(____, 2, ____, 0, 3);
// dst は {30, 40, 50} になる`,
    blanks: [
      { id: "b1", acceptedAnswers: ["arraycopy"] },
      { id: "b2", acceptedAnswers: ["src"] },
      { id: "b3", acceptedAnswers: ["dst"] },
    ],
    explanation:
      "`System.arraycopy(src, srcPos, dest, destPos, length)` は高速な配列コピーメソッドです。srcのsrcPos位置からlength個の要素をdestのdestPos位置にコピーします。`Arrays.copyOf()` や `Arrays.copyOfRange()` よりも低レベルですが柔軟性があります。ネイティブメソッドとして実装されているため高速です。",
  },
  {
    type: "fill_in_blank",
    id: "6-fb-5",
    description:
      "Arrays.fillメソッドを使って配列の全要素を特定の値で埋めるコードを完成させてください。",
    code: `import java.util.Arrays;

int[] scores = new int[5];
Arrays.____(scores, -1);
// scores は {-1, -1, -1, -1, -1} になる
System.out.println(Arrays.____(scores));`,
    blanks: [
      { id: "b1", acceptedAnswers: ["fill"] },
      { id: "b2", acceptedAnswers: ["toString"] },
    ],
    explanation:
      "`Arrays.fill(array, value)` は配列のすべての要素を指定した値で埋めます。`Arrays.fill(array, fromIndex, toIndex, value)` で範囲指定も可能です。`Arrays.toString(array)` は配列の内容を `[要素1, 要素2, ...]` 形式の文字列に変換します。配列を直接 println に渡すとハッシュコードが表示されてしまうため、`Arrays.toString()` を使います。",
  },
  {
    type: "fill_in_blank",
    id: "6-fb-6",
    description:
      "Arrays.copyOfRangeを使って配列の一部を切り出すコードを完成させてください。インデックス1から3（4の手前）までの要素をコピーします。",
    code: `import java.util.Arrays;

int[] original = {10, 20, 30, 40, 50};
int[] sub = Arrays.____(original, ____, ____);
// sub は {20, 30, 40} になる`,
    blanks: [
      { id: "b1", acceptedAnswers: ["copyOfRange"] },
      { id: "b2", acceptedAnswers: ["1"] },
      { id: "b3", acceptedAnswers: ["4"] },
    ],
    explanation:
      "`Arrays.copyOfRange(original, from, to)` は配列の from（含む）から to（含まない）までの範囲をコピーした新しい配列を返します。インデックス 1 から 4（手前）なので、インデックス 1, 2, 3 の要素 {20, 30, 40} がコピーされます。toIndex は配列の長さを超えても良く、その場合はデフォルト値で埋められます。",
  },
  {
    type: "fill_in_blank",
    id: "6-fb-7",
    description:
      "varargs（可変長引数）を使ったメソッド定義を完成させてください。可変長引数は内部的に配列として扱われます。",
    code: `public static int sum(int____ numbers) {
    int total = 0;
    for (int n : numbers) {
        total += n;
    }
    return total;
}`,
    blanks: [
      { id: "b1", acceptedAnswers: ["..."] },
    ],
    explanation:
      "可変長引数（varargs）は `型... 変数名` の構文で、0個以上の引数を配列として受け取ります。メソッド内部では通常の配列と同様に扱えます。可変長引数はメソッドの最後のパラメータにのみ使用でき、1つのメソッドに1つだけ定義できます。`sum(1, 2, 3)` や `sum(new int[]{1, 2, 3})` のどちらでも呼び出せます。",
  },
  {
    type: "code_writing",
    id: "6-cw-3",
    description:
      "int型配列の要素を逆順に並べ替えるプログラムを書いてください。新しい配列を作成せず、元の配列を直接変更（in-place）してください。先頭と末尾の要素を入れ替えるアプローチを使います。配列は {1, 2, 3, 4, 5} を使用してください。",
    starterCode: `import java.util.Arrays;

public class ReverseArray {
    public static void main(String[] args) {
        int[] arr = {1, 2, 3, 4, 5};
        // ここにコードを書いてください

        System.out.println(Arrays.toString(arr));
    }
}`,
    expectedOutput: "[5, 4, 3, 2, 1]",
    keywords: ["for", "int", "length"],
    sampleAnswer: `import java.util.Arrays;

public class ReverseArray {
    public static void main(String[] args) {
        int[] arr = {1, 2, 3, 4, 5};
        for (int i = 0; i < arr.length / 2; i++) {
            int temp = arr[i];
            arr[i] = arr[arr.length - 1 - i];
            arr[arr.length - 1 - i] = temp;
        }
        System.out.println(Arrays.toString(arr));
    }
}`,
    explanation:
      "配列の逆順化は、先頭から中央まで反復し、対称位置の要素を交換します。一時変数 `temp` を使って2つの値を入れ替えます（スワップ）。ループは `arr.length / 2` 回で十分です。要素数が奇数の場合、中央の要素は動かす必要がありません。この手法は追加メモリが不要な in-place アルゴリズムです。",
  },
  {
    type: "code_writing",
    id: "6-cw-4",
    description:
      "2つのソート済みint型配列をマージ（統合）して、1つのソート済み配列を作成するプログラムを書いてください。Arrays.sort()は使わず、2つの配列を先頭から順に比較してマージしてください。\n配列1: {1, 3, 5, 7}\n配列2: {2, 4, 6, 8, 10}",
    starterCode: `import java.util.Arrays;

public class MergeArrays {
    public static void main(String[] args) {
        int[] a = {1, 3, 5, 7};
        int[] b = {2, 4, 6, 8, 10};
        // ここにコードを書いてください

    }
}`,
    expectedOutput: "[1, 2, 3, 4, 5, 6, 7, 8, 10]",
    keywords: ["new", "int[]", "while", "length"],
    sampleAnswer: `import java.util.Arrays;

public class MergeArrays {
    public static void main(String[] args) {
        int[] a = {1, 3, 5, 7};
        int[] b = {2, 4, 6, 8, 10};
        int[] merged = new int[a.length + b.length];
        int i = 0, j = 0, k = 0;
        while (i < a.length && j < b.length) {
            if (a[i] <= b[j]) {
                merged[k++] = a[i++];
            } else {
                merged[k++] = b[j++];
            }
        }
        while (i < a.length) {
            merged[k++] = a[i++];
        }
        while (j < b.length) {
            merged[k++] = b[j++];
        }
        System.out.println(Arrays.toString(merged));
    }
}`,
    explanation:
      "これはマージソートの「マージ」部分に相当するアルゴリズムです。2つのポインタ（i, j）でそれぞれの配列を走査し、小さい方を結果配列に追加します。一方の配列が先に終わった場合、もう一方の残りをすべてコピーします。計算量は O(n+m) で、ソート済み配列の統合に最適な方法です。",
  },
  {
    type: "code_writing",
    id: "6-cw-5",
    description:
      "3x3の二次元配列（行列）の転置行列を求めるプログラムを書いてください。転置行列とは、行と列を入れ替えた行列です。元の行列と転置行列の両方を出力してください。\n元の行列：\n```\n1 2 3\n4 5 6\n7 8 9\n```\n転置行列：\n```\n1 4 7\n2 5 8\n3 6 9\n```",
    starterCode: `public class Transpose {
    public static void main(String[] args) {
        int[][] matrix = {
            {1, 2, 3},
            {4, 5, 6},
            {7, 8, 9}
        };
        // ここにコードを書いてください

    }
}`,
    expectedOutput: "Original:\n1 2 3\n4 5 6\n7 8 9\nTransposed:\n1 4 7\n2 5 8\n3 6 9",
    keywords: ["int[][]", "new", "for", "length"],
    sampleAnswer: `public class Transpose {
    public static void main(String[] args) {
        int[][] matrix = {
            {1, 2, 3},
            {4, 5, 6},
            {7, 8, 9}
        };
        int rows = matrix.length;
        int cols = matrix[0].length;
        int[][] transposed = new int[cols][rows];
        for (int i = 0; i < rows; i++) {
            for (int j = 0; j < cols; j++) {
                transposed[j][i] = matrix[i][j];
            }
        }
        System.out.println("Original:");
        for (int i = 0; i < rows; i++) {
            for (int j = 0; j < cols; j++) {
                if (j > 0) System.out.print(" ");
                System.out.print(matrix[i][j]);
            }
            System.out.println();
        }
        System.out.println("Transposed:");
        for (int i = 0; i < cols; i++) {
            for (int j = 0; j < rows; j++) {
                if (j > 0) System.out.print(" ");
                System.out.print(transposed[i][j]);
            }
            System.out.println();
        }
    }
}`,
    explanation:
      "転置行列は `transposed[j][i] = matrix[i][j]` で作成できます。元の行列の行が転置行列の列に、列が行になります。新しい配列のサイズは `new int[cols][rows]`（元の列数×行数）です。正方行列の場合はin-placeで転置可能ですが、一般的には新しい配列を作成する方が安全です。行列の転置は線形代数や画像処理でよく使われます。",
  },
];
