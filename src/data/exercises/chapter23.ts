import { Exercise } from "@/types/exercise";

export const chapter23Exercises: Exercise[] = [
  {
    type: "multiple_choice",
    id: "23-mc-1",
    question:
      "ExecutorServiceについて正しい説明をすべて選びなさい。",
    options: [
      "ExecutorServiceはスレッドプールを管理するためのインターフェースである",
      "shutdown()を呼び出すと、実行中のタスクが即座に中断される",
      "submit()メソッドはFutureオブジェクトを返す",
      "Executors.newFixedThreadPool()は固定サイズのスレッドプールを作成する",
    ],
    correctIndexes: [0, 2, 3],
    explanation:
      "ExecutorServiceはjava.util.concurrentパッケージのインターフェースで、スレッドプールの管理を行います。submit()はFutureを返し、非同期タスクの結果を取得できます。shutdown()は新しいタスクの受付を停止しますが、実行中のタスクは完了まで待ちます。即座に中断するにはshutdownNow()を使います。Executors.newFixedThreadPool(n)は固定数nのスレッドプールを作成します。",
  },
  {
    type: "multiple_choice",
    id: "23-mc-2",
    question:
      "次のコードの実行結果として正しいものはどれですか？\n```java\nExecutorService es = Executors.newFixedThreadPool(2);\nFuture<Integer> f1 = es.submit(() -> {\n    Thread.sleep(100);\n    return 10;\n});\nFuture<Integer> f2 = es.submit(() -> 20);\nSystem.out.println(f1.get() + f2.get());\nes.shutdown();\n```",
    options: [
      "30",
      "コンパイルエラー",
      "10",
      "実行時例外が発生する",
    ],
    correctIndexes: [0],
    explanation:
      "submit()にCallable<Integer>を渡しているため、Future<Integer>が返されます。f1.get()は10を、f2.get()は20を返し、合計30が出力されます。get()メソッドはタスクの完了を待ってから結果を返すブロッキングメソッドです。Thread.sleep()で待機しても結果は変わりません。",
  },
  {
    type: "multiple_choice",
    id: "23-mc-3",
    question:
      "CompletableFutureのメソッドについて正しいものをすべて選びなさい。",
    options: [
      "thenApply()は前のステージの結果を変換し、新しいCompletableFutureを返す",
      "thenAccept()は結果を受け取り、戻り値なし（CompletableFuture<Void>）を返す",
      "thenCompose()はネストしたCompletableFutureをフラットにする",
      "supplyAsync()は戻り値のない非同期処理を開始する",
    ],
    correctIndexes: [0, 1, 2],
    explanation:
      "thenApply()はFunction<T,R>を受け取り結果を変換します。thenAccept()はConsumer<T>を受け取り結果を消費します（戻り値なし）。thenCompose()はFunction<T, CompletableFuture<R>>を受け取り、ネストを防ぎます（StreamのflatMapに相当）。supplyAsync()はSupplier<T>を受け取り戻り値のある非同期処理を開始します。戻り値のない非同期処理はrunAsync()です。",
  },
  {
    type: "multiple_choice",
    id: "23-mc-4",
    question:
      "ConcurrentHashMapについて正しい説明をすべて選びなさい。",
    options: [
      "nullキーおよびnull値を許容しない",
      "putIfAbsent()メソッドはキーが存在しない場合のみ値を追加する",
      "イテレーション中にConcurrentModificationExceptionがスローされる可能性がある",
      "compute()メソッドで値のアトミックな計算・更新ができる",
    ],
    correctIndexes: [0, 1, 3],
    explanation:
      "ConcurrentHashMapはnullキー・null値を許容しません（HashMapとは異なる点）。putIfAbsent()はアトミックにキーの存在確認と追加を行います。ConcurrentHashMapの反復子は弱い整合性（weakly consistent）であり、ConcurrentModificationExceptionはスローしません。compute()、merge()等でアトミックな値の更新が可能です。",
  },
  {
    type: "multiple_choice",
    id: "23-mc-5",
    question:
      "次のコードの出力として正しいものはどれですか？\n```java\nCompletableFuture<String> cf = CompletableFuture.supplyAsync(() -> \"Hello\")\n    .thenApply(s -> s + \" World\")\n    .thenApply(String::toUpperCase);\nSystem.out.println(cf.get());\n```",
    options: [
      "Hello World",
      "HELLO WORLD",
      "Hello",
      "コンパイルエラー",
    ],
    correctIndexes: [1],
    explanation:
      "supplyAsync()で\"Hello\"を返し、最初のthenApply()で\" World\"を連結して\"Hello World\"にし、次のthenApply()でtoUpperCase()を適用して\"HELLO WORLD\"になります。CompletableFutureのチェーンは各ステージの出力が次のステージの入力になります。",
  },
  {
    type: "fill_in_blank",
    id: "23-fb-1",
    description:
      "ExecutorServiceを使って固定サイズ3のスレッドプールを作成し、Callableタスクを送信して結果を取得するコードを完成させてください。",
    code: `ExecutorService executor = Executors.______(3);
Future<String> future = executor.______(() -> "完了");
String result = future.______();
executor.shutdown();`,
    blanks: [
      { id: "b1", acceptedAnswers: ["newFixedThreadPool"] },
      { id: "b2", acceptedAnswers: ["submit"] },
      { id: "b3", acceptedAnswers: ["get"] },
    ],
    explanation:
      "Executors.newFixedThreadPool(3)で固定サイズ3のスレッドプールを作成します。submit()でCallableタスクを送信するとFutureが返されます。Future.get()でタスクの実行結果を取得できます（ブロッキング呼び出し）。",
  },
  {
    type: "fill_in_blank",
    id: "23-fb-2",
    description:
      "CompletableFutureを使って非同期に値を計算し、結果を変換するコードを完成させてください。",
    code: `CompletableFuture<Integer> cf = CompletableFuture.______(()  -> 42)
    .______(n -> n * 2);
System.out.println(cf.get()); // 84`,
    blanks: [
      { id: "b1", acceptedAnswers: ["supplyAsync"] },
      { id: "b2", acceptedAnswers: ["thenApply"] },
    ],
    explanation:
      "CompletableFuture.supplyAsync()はSupplier<T>を受け取り、別スレッドで非同期に値を計算します。thenApply()はFunction<T,R>を受け取り、前ステージの結果を変換して新しいCompletableFutureを返します。42 * 2 = 84が出力されます。",
  },
  {
    type: "fill_in_blank",
    id: "23-fb-3",
    description:
      "ConcurrentHashMapを使ってスレッドセーフにカウントアップするコードを完成させてください。",
    code: `ConcurrentHashMap<String, Integer> map = new ConcurrentHashMap<>();
map.put("count", 0);
// アトミックに値を更新する
map.______("count", (key, val) -> val + 1);`,
    blanks: [
      { id: "b1", acceptedAnswers: ["compute"] },
    ],
    explanation:
      "ConcurrentHashMapのcompute()メソッドは、指定されたキーに対してBiFunction<K, V, V>を使ってアトミックに値を計算・更新します。ラムダ式の第1引数がキー、第2引数が現在の値で、戻り値が新しい値になります。これにより競合状態を防ぎながら値を更新できます。",
  },
  {
    type: "code_writing",
    id: "23-cw-1",
    description:
      "ExecutorServiceとFutureを使い、3つの非同期タスクを並行実行して各タスクの結果（整数）を合算するプログラムを書いてください。各タスクはそれぞれ10, 20, 30を返すものとします。",
    starterCode: `import java.util.concurrent.*;

public class ParallelSum {
    public static void main(String[] args) throws Exception {
        // ここにコードを書いてください

    }
}`,
    expectedOutput: "合計: 60",
    keywords: ["ExecutorService", "submit", "Future", "get", "shutdown"],
    sampleAnswer: `import java.util.concurrent.*;

public class ParallelSum {
    public static void main(String[] args) throws Exception {
        ExecutorService executor = Executors.newFixedThreadPool(3);

        Future<Integer> f1 = executor.submit(() -> 10);
        Future<Integer> f2 = executor.submit(() -> 20);
        Future<Integer> f3 = executor.submit(() -> 30);

        int total = f1.get() + f2.get() + f3.get();
        System.out.println("合計: " + total);

        executor.shutdown();
    }
}`,
    explanation:
      "ExecutorService.submit()にCallable<Integer>を渡すと、Future<Integer>が返されます。各Futureのget()で結果を取得し合算します。get()はタスク完了までブロックするため、すべてのタスクの完了を待ってから結果を利用できます。最後にshutdown()でスレッドプールを解放することが重要です。",
  },
  {
    type: "code_writing",
    id: "23-cw-2",
    description:
      "CompletableFutureを使って、2つの非同期処理の結果を組み合わせるプログラムを書いてください。1つ目は「Hello」を返し、2つ目は「World」を返すものとします。thenCombine()を使って両方の結果を結合し表示してください。",
    starterCode: `import java.util.concurrent.*;

public class CombineAsync {
    public static void main(String[] args) throws Exception {
        // ここにコードを書いてください

    }
}`,
    expectedOutput: "Hello World",
    keywords: ["CompletableFuture", "supplyAsync", "thenCombine"],
    sampleAnswer: `import java.util.concurrent.*;

public class CombineAsync {
    public static void main(String[] args) throws Exception {
        CompletableFuture<String> cf1 = CompletableFuture.supplyAsync(() -> "Hello");
        CompletableFuture<String> cf2 = CompletableFuture.supplyAsync(() -> "World");

        CompletableFuture<String> combined = cf1.thenCombine(cf2, (s1, s2) -> s1 + " " + s2);

        System.out.println(combined.get());
    }
}`,
    explanation:
      "CompletableFuture.thenCombine()は2つのCompletableFutureの結果を組み合わせるメソッドです。BiFunction<T, U, V>を受け取り、両方の結果が揃った時点で関数を適用します。cf1とcf2は独立して並行実行され、両方完了後に結合されます。これはStreamの操作とは異なり、非同期の並行処理を表現できます。",
  },
  // ===== 以下、追加問題（15問） =====
  {
    type: "multiple_choice",
    id: "23-mc-6",
    question:
      "Executorsファクトリメソッドについて正しいものをすべて選びなさい。",
    options: [
      "newCachedThreadPool()は必要に応じてスレッドを生成し、アイドルスレッドを再利用する",
      "newSingleThreadExecutor()は常に1つのスレッドでタスクを順番に実行する",
      "newScheduledThreadPool()は遅延実行や定期実行のスケジューリングが可能である",
      "newFixedThreadPool()のスレッド数は実行中に動的に変更できる",
    ],
    correctIndexes: [0, 1, 2],
    explanation:
      "newCachedThreadPool()はスレッド数に上限がなく、60秒アイドルのスレッドは破棄されます。短時間のタスクが多い場合に適しています。newSingleThreadExecutor()は1スレッドで順次実行を保証します。newScheduledThreadPool()はScheduledExecutorServiceを返し、schedule()やscheduleAtFixedRate()で遅延・定期実行が可能です。newFixedThreadPool()のスレッド数は生成時に固定され、後から変更できません。",
  },
  {
    type: "multiple_choice",
    id: "23-mc-7",
    question:
      "Future.get()に関する説明として正しいものをすべて選びなさい。",
    options: [
      "タスクが完了するまでブロックする",
      "get(long timeout, TimeUnit unit)でタイムアウトを指定できる",
      "タスク内で例外が発生した場合、ExecutionExceptionがスローされる",
      "cancel(true)で実行中のタスクを即座に停止できる",
    ],
    correctIndexes: [0, 1, 2],
    explanation:
      "Future.get()はタスクの完了まで呼び出し元スレッドをブロックします。get(timeout, unit)はタイムアウト付きで、TimeoutExceptionがスローされる可能性があります。タスク内で例外が発生するとExecutionExceptionにラップされてスローされます。cancel(true)は割り込みフラグを設定しますが、タスクが割り込みに応答する実装でなければ即座に停止するとは限りません。",
  },
  {
    type: "multiple_choice",
    id: "23-mc-8",
    question:
      "CompletableFutureの例外処理メソッドについて正しいものをすべて選びなさい。",
    options: [
      "exceptionally()は例外が発生した場合のみ実行されるフォールバック処理を定義する",
      "handle()は正常結果と例外の両方を受け取って処理できる",
      "whenComplete()は結果を変換せず、副作用的な処理を行う",
      "exceptionally()が返す値は次のステージに渡される",
    ],
    correctIndexes: [0, 1, 2, 3],
    explanation:
      "exceptionally()はFunction<Throwable, T>を受け取り、例外発生時にフォールバック値を返します。この値は次のステージに正常値として渡されます。handle()はBiFunction<T, Throwable, R>を受け取り、正常完了・異常完了の両方に対応します。whenComplete()はBiConsumer<T, Throwable>を受け取り、副作用的な処理（ログ出力等）を行いますが、結果自体は変換しません。",
  },
  {
    type: "multiple_choice",
    id: "23-mc-9",
    question:
      "次のコードの実行結果として正しいものはどれですか？\n```java\nCompletableFuture<String> cf = CompletableFuture.supplyAsync(() -> {\n    throw new RuntimeException(\"エラー\");\n}).exceptionally(ex -> \"デフォルト値\")\n  .thenApply(s -> s + \"!\");\nSystem.out.println(cf.get());\n```",
    options: [
      "ExecutionExceptionがスローされる",
      "デフォルト値!",
      "デフォルト値",
      "コンパイルエラー",
    ],
    correctIndexes: [1],
    explanation:
      "supplyAsync()内でRuntimeExceptionがスローされますが、exceptionally()がフォールバック値\"デフォルト値\"を返します。この値は次のthenApply()に正常値として渡され、\"!\"が付加されて\"デフォルト値!\"になります。exceptionally()は例外をリカバリーし、チェーンを正常フローに戻す役割を果たします。",
  },
  {
    type: "multiple_choice",
    id: "23-mc-10",
    question:
      "CopyOnWriteArrayListについて正しいものをすべて選びなさい。",
    options: [
      "書き込み操作（add, set等）の際に内部配列のコピーが作成される",
      "読み取り操作にロックは不要である",
      "書き込みが頻繁な場合にパフォーマンスが良い",
      "イテレーション中にConcurrentModificationExceptionはスローされない",
    ],
    correctIndexes: [0, 1, 3],
    explanation:
      "CopyOnWriteArrayListは書き込み時に内部配列全体をコピーするため、読み取り操作はロック不要でスレッドセーフです。イテレータはスナップショット（コピー時点の配列）を参照するため、ConcurrentModificationExceptionはスローされません。しかし、書き込みのたびに配列コピーが発生するため、書き込みが頻繁な場合はパフォーマンスが悪化します。読み取りが多く書き込みが少ないケースに適しています。",
  },
  {
    type: "multiple_choice",
    id: "23-mc-11",
    question:
      "BlockingQueueについて正しいものをすべて選びなさい。",
    options: [
      "put()はキューが満杯の場合、空きができるまでブロックする",
      "take()はキューが空の場合、要素が追加されるまでブロックする",
      "offer()はキューが満杯の場合にfalseを返す（ブロックしない）",
      "ArrayBlockingQueueは容量制限のないキューである",
    ],
    correctIndexes: [0, 1, 2],
    explanation:
      "BlockingQueueはスレッド間のデータ受け渡しに使われる同期キューです。put()は満杯時にブロックし、take()は空時にブロックします。offer()は非ブロッキングで、追加できなければfalseを返します（タイムアウト版もあります）。ArrayBlockingQueueは固定容量の有界キューです。容量制限のないキューにはLinkedBlockingQueue（デフォルト容量Integer.MAX_VALUE）があります。",
  },
  {
    type: "multiple_choice",
    id: "23-mc-12",
    question:
      "CompletableFutureの並列実行メソッドについて正しいものをすべて選びなさい。",
    options: [
      "allOf()はすべてのCompletableFutureが完了するまで待機する",
      "anyOf()は最初に完了したCompletableFutureの結果を返す",
      "allOf()はCompletableFuture<Void>を返す",
      "anyOf()はCompletableFuture<Object>を返す",
    ],
    correctIndexes: [0, 1, 2, 3],
    explanation:
      "CompletableFuture.allOf(cfs...)はすべてのCompletableFutureが完了するのを待ちますが、個々の結果は返さずCompletableFuture<Void>を返します。各結果が必要な場合は個別にget()します。anyOf(cfs...)は最初に完了したものの結果をObject型で返します。型安全性のため、結果は適切にキャストする必要があります。",
  },
  {
    type: "multiple_choice",
    id: "23-mc-13",
    question:
      "次のコードの問題点はどれですか？\n```java\nExecutorService es = Executors.newFixedThreadPool(2);\nfor (int i = 0; i < 100; i++) {\n    es.submit(() -> {\n        // 処理\n    });\n}\n// es.shutdown() は呼ばれない\n```",
    options: [
      "スレッドプールのスレッドが終了せず、JVMがシャットダウンしない",
      "100個のスレッドが同時に起動してメモリ不足になる",
      "submit()がnullを返す",
      "コンパイルエラーが発生する",
    ],
    correctIndexes: [0],
    explanation:
      "ExecutorServiceのスレッドは非デーモンスレッドであるため、shutdown()を呼ばないとスレッドプールが生存し続け、JVMが終了しません。newFixedThreadPool(2)は最大2スレッドなので100スレッドが同時起動することはなく、タスクはキューで待機します。ベストプラクティスはtry-finallyやtry-with-resources（Java 19+のAutoCloseable対応）でshutdown()を確実に呼ぶことです。",
  },
  {
    type: "fill_in_blank",
    id: "23-fb-4",
    description:
      "ScheduledExecutorServiceを使って、1秒後に実行される遅延タスクと、2秒間隔で定期実行されるタスクを設定するコードを完成させてください。",
    code: `ScheduledExecutorService scheduler = Executors.________(1);

// 1秒後に1回だけ実行
scheduler.______(
    () -> System.out.println("遅延タスク実行"),
    1, TimeUnit.SECONDS
);

// 初回0秒後、以降2秒間隔で繰り返し実行
scheduler.______(
    () -> System.out.println("定期タスク実行"),
    0, 2, TimeUnit.SECONDS
);`,
    blanks: [
      { id: "b1", acceptedAnswers: ["newScheduledThreadPool"] },
      { id: "b2", acceptedAnswers: ["schedule"] },
      { id: "b3", acceptedAnswers: ["scheduleAtFixedRate"] },
    ],
    explanation:
      "Executors.newScheduledThreadPool()でスケジュール実行対応のスレッドプールを作成します。schedule()は指定時間後に1回だけタスクを実行します。scheduleAtFixedRate()は初回遅延後に指定間隔で繰り返し実行します。scheduleWithFixedDelay()は前のタスクの終了から指定時間後に次のタスクを開始する別のパターンです。",
  },
  {
    type: "fill_in_blank",
    id: "23-fb-5",
    description:
      "CompletableFutureのthenCompose()を使って、非同期処理をチェーンするコードを完成させてください。ユーザーID取得→ユーザー名取得の連続処理です。",
    code: `CompletableFuture<String> result = CompletableFuture
    .______(()  -> getUserId())       // Integer を返す
    .______(id -> fetchUserName(id)); // CompletableFuture<String> を返す

// fetchUserName の定義
CompletableFuture<String> fetchUserName(int id) {
    return CompletableFuture.______(()  -> "ユーザー" + id);
}`,
    blanks: [
      { id: "b1", acceptedAnswers: ["supplyAsync"] },
      { id: "b2", acceptedAnswers: ["thenCompose"] },
      { id: "b3", acceptedAnswers: ["supplyAsync"] },
    ],
    explanation:
      "thenCompose()はFunction<T, CompletableFuture<R>>を受け取り、前のステージの結果から新しいCompletableFutureを返す関数を適用します。thenApply()を使うとCompletableFuture<CompletableFuture<String>>とネストしてしまいますが、thenCompose()はフラットにしてCompletableFuture<String>にします。StreamのflatMap()に相当する操作です。",
  },
  {
    type: "fill_in_blank",
    id: "23-fb-6",
    description:
      "invokeAll()を使って複数のCallableタスクを一括実行し、結果を取得するコードを完成させてください。",
    code: `ExecutorService executor = Executors.newFixedThreadPool(3);
List<______<Integer>> tasks = List.of(
    () -> 10,
    () -> 20,
    () -> 30
);
List<______<Integer>> futures = executor.______(tasks);
int total = 0;
for (Future<Integer> f : futures) {
    total += f.get();
}
System.out.println("合計: " + total); // 合計: 60`,
    blanks: [
      { id: "b1", acceptedAnswers: ["Callable"] },
      { id: "b2", acceptedAnswers: ["Future"] },
      { id: "b3", acceptedAnswers: ["invokeAll"] },
    ],
    explanation:
      "ExecutorService.invokeAll()はCallableのコレクションを受け取り、すべてのタスクが完了するまで待機してからFutureのリストを返します。返されたFutureはすべて完了済みなので、get()はブロックしません。一方、invokeAny()は最初に成功したタスクの結果だけを返し、残りのタスクをキャンセルします。",
  },
  {
    type: "fill_in_blank",
    id: "23-fb-7",
    description:
      "ConcurrentLinkedQueueを使ったスレッドセーフなキュー操作のコードを完成させてください。",
    code: `ConcurrentLinkedQueue<String> queue = new ConcurrentLinkedQueue<>();

// 要素を追加（常に成功）
queue.______("タスクA");
queue.______("タスクB");

// 先頭要素を取得して削除（空ならnull）
String task = queue.______();

// 先頭要素を取得（削除しない、空ならnull）
String next = queue.______();`,
    blanks: [
      { id: "b1", acceptedAnswers: ["offer", "add"] },
      { id: "b2", acceptedAnswers: ["offer", "add"] },
      { id: "b3", acceptedAnswers: ["poll"] },
      { id: "b4", acceptedAnswers: ["peek"] },
    ],
    explanation:
      "ConcurrentLinkedQueueはロックフリーのスレッドセーフキューです。offer()/add()で要素を末尾に追加します（容量制限なしなので常に成功）。poll()は先頭要素を取得して削除し、空の場合はnullを返します。peek()は先頭要素を取得しますが削除しません。BlockingQueueと異なりブロッキング操作はなく、ノンブロッキングで動作します。",
  },
  {
    type: "code_writing",
    id: "23-cw-3",
    description:
      "CompletableFutureを使って3つのAPIから並行にデータを取得し、すべての結果が揃ったら結合して表示するプログラムを書いてください。allOf()を使用し、各APIは文字列を返すものとします。API呼び出しはThread.sleep()でシミュレーションしてください。",
    starterCode: `import java.util.concurrent.*;

public class ParallelApiCall {
    public static void main(String[] args) throws Exception {
        // ここにコードを書いてください

    }
}`,
    expectedOutput: "結果: ユーザー情報, 注文情報, 在庫情報",
    keywords: ["CompletableFuture", "supplyAsync", "allOf", "join", "thenRun"],
    sampleAnswer: `import java.util.concurrent.*;

public class ParallelApiCall {
    static String fetchUser() {
        try { Thread.sleep(100); } catch (InterruptedException e) {}
        return "ユーザー情報";
    }
    static String fetchOrders() {
        try { Thread.sleep(200); } catch (InterruptedException e) {}
        return "注文情報";
    }
    static String fetchInventory() {
        try { Thread.sleep(150); } catch (InterruptedException e) {}
        return "在庫情報";
    }

    public static void main(String[] args) throws Exception {
        CompletableFuture<String> userCf = CompletableFuture.supplyAsync(() -> fetchUser());
        CompletableFuture<String> ordersCf = CompletableFuture.supplyAsync(() -> fetchOrders());
        CompletableFuture<String> inventoryCf = CompletableFuture.supplyAsync(() -> fetchInventory());

        CompletableFuture<Void> allDone = CompletableFuture.allOf(userCf, ordersCf, inventoryCf);
        allDone.get();

        String result = String.join(", ", userCf.get(), ordersCf.get(), inventoryCf.get());
        System.out.println("結果: " + result);
    }
}`,
    explanation:
      "CompletableFuture.allOf()はすべてのCompletableFutureが完了するまで待機するCompletableFuture<Void>を返します。allOf()自体は結果を返さないため、個別のCompletableFutureからget()で結果を取得します。3つのAPI呼び出しが並行に実行されるため、逐次実行（100+200+150=450ms）よりも高速（約200ms、最も遅いものに律速）に完了します。",
  },
  {
    type: "code_writing",
    id: "23-cw-4",
    description:
      "Semaphoreを使って、同時に最大3つのスレッドだけがリソースにアクセスできるように制限するプログラムを書いてください。10個のスレッドがリソースにアクセスしようとする状況をシミュレーションしてください。",
    starterCode: `import java.util.concurrent.*;

public class SemaphoreExample {
    public static void main(String[] args) {
        // ここにコードを書いてください

    }
}`,
    keywords: ["Semaphore", "acquire", "release", "try", "finally"],
    sampleAnswer: `import java.util.concurrent.*;

public class SemaphoreExample {
    private static final Semaphore semaphore = new Semaphore(3);

    public static void main(String[] args) {
        ExecutorService executor = Executors.newFixedThreadPool(10);

        for (int i = 1; i <= 10; i++) {
            final int taskId = i;
            executor.submit(() -> {
                try {
                    semaphore.acquire();
                    System.out.println("タスク" + taskId + " リソースにアクセス中 (許可数: " + semaphore.availablePermits() + ")");
                    Thread.sleep(1000);
                } catch (InterruptedException e) {
                    Thread.currentThread().interrupt();
                } finally {
                    semaphore.release();
                    System.out.println("タスク" + taskId + " リソースを解放");
                }
            });
        }

        executor.shutdown();
    }
}`,
    explanation:
      "Semaphoreは同時アクセス数を制限する同期プリミティブです。コンストラクタで許可数（ここでは3）を指定します。acquire()は許可を1つ取得し、利用可能な許可がない場合はブロックします。release()は許可を1つ返却します。release()はfinallyブロック内で確実に呼び出すことが重要です。Semaphoreはデータベース接続プールやレート制限などに活用されます。",
  },
  {
    type: "code_writing",
    id: "23-cw-5",
    description:
      "CompletableFutureのhandle()メソッドを使って、正常時と異常時の両方に対応する堅牢な非同期処理チェーンを書いてください。ランダムに例外が発生する可能性のあるタスクを実行し、成功時は結果を、失敗時はデフォルト値を返すようにしてください。",
    starterCode: `import java.util.concurrent.*;

public class RobustAsync {
    public static void main(String[] args) throws Exception {
        // ここにコードを書いてください

    }
}`,
    keywords: ["CompletableFuture", "handle", "supplyAsync", "thenApply"],
    sampleAnswer: `import java.util.concurrent.*;

public class RobustAsync {
    public static void main(String[] args) throws Exception {
        CompletableFuture<String> result = CompletableFuture
            .supplyAsync(() -> {
                if (Math.random() > 0.5) {
                    throw new RuntimeException("API呼び出し失敗");
                }
                return "APIレスポンスデータ";
            })
            .handle((data, ex) -> {
                if (ex != null) {
                    System.out.println("例外発生: " + ex.getMessage());
                    return "デフォルトデータ";
                }
                return data;
            })
            .thenApply(s -> "処理済み: " + s);

        System.out.println(result.get());
    }
}`,
    explanation:
      "handle()はBiFunction<T, Throwable, R>を受け取り、正常完了と例外完了の両方に対応します。第1引数が正常結果（例外時はnull）、第2引数が例外（正常時はnull）です。exceptionally()とは異なり、正常時の処理も定義できるため、共通のログ出力やメトリクス記録にも使えます。handle()で例外をリカバリーした後のthenApply()は正常フローとして実行されます。",
  },
];
