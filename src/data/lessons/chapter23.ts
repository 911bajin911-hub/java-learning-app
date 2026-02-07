import { Chapter } from "@/types/lesson";

export const chapter23: Chapter = {
  id: 23,
  title: "並行処理 応用",
  phase: 3,
  description: "ExecutorService、Future、CompletableFuture、並行コレクションなど高度な並行処理",
  sections: [
    {
      id: "23-1",
      title: "ExecutorServiceとスレッドプール",
      content: `## ExecutorServiceとスレッドプール

Javaの並行処理において、スレッドを直接生成・管理するのは非効率でエラーの原因になりやすいため、\`java.util.concurrent\` パッケージの \`ExecutorService\` を使うのが推奨されます。
\`ExecutorService\` はスレッドプールを管理し、タスクの実行を効率的に行うためのフレームワークです。

### ExecutorServiceの基本

\`ExecutorService\` は \`Executor\` インターフェースを拡張したもので、タスクの送信・管理・終了を制御できます。

\`\`\`java
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;

public class ExecutorServiceDemo {
    public static void main(String[] args) {
        // 固定サイズのスレッドプールを作成
        ExecutorService executor = Executors.newFixedThreadPool(3);

        for (int i = 0; i < 5; i++) {
            final int taskId = i;
            executor.submit(() -> {
                System.out.println("タスク " + taskId + " 実行中 - "
                    + Thread.currentThread().getName());
                try {
                    Thread.sleep(1000);
                } catch (InterruptedException e) {
                    Thread.currentThread().interrupt();
                }
            });
        }

        // 新しいタスクの受付を停止し、既存タスクの完了を待つ
        executor.shutdown();
    }
}
\`\`\`

### スレッドプールの種類

\`Executors\` ファクトリクラスはいくつかのスレッドプール生成メソッドを提供します。

\`\`\`java
import java.util.concurrent.*;

public class ThreadPoolTypes {
    public static void main(String[] args) {
        // 固定サイズスレッドプール: 指定した数のスレッドを再利用
        ExecutorService fixed = Executors.newFixedThreadPool(4);

        // キャッシュスレッドプール: 必要に応じてスレッドを生成、60秒間未使用で回収
        ExecutorService cached = Executors.newCachedThreadPool();

        // シングルスレッド: 1つのスレッドで順次実行
        ExecutorService single = Executors.newSingleThreadExecutor();

        // スケジュール実行: 遅延実行や定期実行が可能
        ScheduledExecutorService scheduled = Executors.newScheduledThreadPool(2);

        // 定期実行の例
        scheduled.scheduleAtFixedRate(
            () -> System.out.println("定期実行: " + System.currentTimeMillis()),
            0,      // 初回遅延
            2,      // 間隔
            TimeUnit.SECONDS
        );
    }
}
\`\`\`

### シャットダウンの正しい方法

\`ExecutorService\` を使い終わったら、必ず適切にシャットダウンする必要があります。

\`\`\`java
import java.util.concurrent.*;

public class ShutdownDemo {
    public static void main(String[] args) throws InterruptedException {
        ExecutorService executor = Executors.newFixedThreadPool(3);

        // タスクを送信
        executor.submit(() -> {
            try { Thread.sleep(3000); } catch (InterruptedException e) {
                Thread.currentThread().interrupt();
            }
            System.out.println("タスク完了");
        });

        // shutdown(): 新しいタスクを受け付けなくなるが、実行中のタスクは完了まで待つ
        executor.shutdown();

        // awaitTermination(): 指定時間だけタスクの完了を待つ
        boolean terminated = executor.awaitTermination(5, TimeUnit.SECONDS);
        if (!terminated) {
            // タイムアウト時に強制停止
            executor.shutdownNow(); // 実行中のタスクに割り込みを行う
        }

        System.out.println("すべてのタスクが終了: " + executor.isTerminated());
    }
}
\`\`\`

### 試験のポイント

| メソッド | 説明 |
|:---|:---|
| \`newFixedThreadPool(n)\` | 固定n個のスレッドで再利用 |
| \`newCachedThreadPool()\` | 必要に応じて生成、未使用なら回収 |
| \`newSingleThreadExecutor()\` | 単一スレッドで順次実行 |
| \`newScheduledThreadPool(n)\` | 遅延・定期実行対応 |
| \`shutdown()\` | 新規タスク拒否、実行中は継続 |
| \`shutdownNow()\` | 実行中タスクに割り込み、待機タスクを返す |

- \`shutdown()\` と \`shutdownNow()\` の違いを理解すること
- スレッドプールの種類ごとの特徴を把握すること`,
    },
    {
      id: "23-2",
      title: "FutureとCallable",
      content: `## FutureとCallable

\`Runnable\` はタスクの実行結果を返すことができませんが、\`Callable\` インターフェースを使えば戻り値を持つタスクを定義できます。
\`Future\` は非同期処理の結果を表すオブジェクトで、計算が完了したかどうかの確認や結果の取得ができます。

### CallableとRunnableの違い

\`\`\`java
import java.util.concurrent.*;

public class CallableVsRunnable {
    public static void main(String[] args) throws Exception {
        // Runnable: 戻り値なし、チェック例外をスローできない
        Runnable runnable = () -> {
            System.out.println("Runnableタスク");
            // return 値; はできない
        };

        // Callable: 戻り値あり、チェック例外をスロー可能
        Callable<String> callable = () -> {
            Thread.sleep(1000); // チェック例外をスロー可能
            return "Callableの結果";
        };

        ExecutorService executor = Executors.newFixedThreadPool(2);

        // Runnableの送信（Futureは返るが、結果はnull）
        Future<?> runnableFuture = executor.submit(runnable);
        System.out.println("Runnable結果: " + runnableFuture.get()); // null

        // Callableの送信（Futureに結果が格納される）
        Future<String> callableFuture = executor.submit(callable);
        System.out.println("Callable結果: " + callableFuture.get()); // "Callableの結果"

        executor.shutdown();
    }
}
\`\`\`

### Futureの主要メソッド

\`\`\`java
import java.util.concurrent.*;

public class FutureMethodsDemo {
    public static void main(String[] args) {
        ExecutorService executor = Executors.newSingleThreadExecutor();

        Future<Integer> future = executor.submit(() -> {
            Thread.sleep(2000);
            return 42;
        });

        try {
            // isDone(): タスクが完了したかどうかを確認（ブロックしない）
            System.out.println("完了？: " + future.isDone()); // false

            // get(): 結果を取得（タスクが完了するまでブロック）
            Integer result = future.get();
            System.out.println("結果: " + result); // 42

            // get(timeout, unit): タイムアウト付きで結果を取得
            // future.get(3, TimeUnit.SECONDS);

            System.out.println("完了？: " + future.isDone()); // true

            // isCancelled(): キャンセルされたかどうか
            System.out.println("キャンセル？: " + future.isCancelled()); // false

        } catch (InterruptedException e) {
            Thread.currentThread().interrupt();
        } catch (ExecutionException e) {
            // タスク内で発生した例外はExecutionExceptionにラップされる
            System.out.println("タスク内例外: " + e.getCause());
        }

        executor.shutdown();
    }
}
\`\`\`

### 複数のCallableタスクを実行する

\`\`\`java
import java.util.concurrent.*;
import java.util.*;

public class MultipleCallables {
    public static void main(String[] args) throws Exception {
        ExecutorService executor = Executors.newFixedThreadPool(3);

        List<Callable<String>> tasks = List.of(
            () -> { Thread.sleep(2000); return "タスクA完了"; },
            () -> { Thread.sleep(1000); return "タスクB完了"; },
            () -> { Thread.sleep(3000); return "タスクC完了"; }
        );

        // invokeAll(): すべてのタスクが完了するまで待機
        List<Future<String>> futures = executor.invokeAll(tasks);
        for (Future<String> f : futures) {
            System.out.println(f.get());
        }

        // invokeAny(): 最初に完了したタスクの結果を返す（他はキャンセル）
        String first = executor.invokeAny(tasks);
        System.out.println("最初に完了: " + first); // "タスクB完了"

        executor.shutdown();
    }
}
\`\`\`

### Futureのキャンセル

\`\`\`java
import java.util.concurrent.*;

public class FutureCancelDemo {
    public static void main(String[] args) throws InterruptedException {
        ExecutorService executor = Executors.newSingleThreadExecutor();

        Future<String> future = executor.submit(() -> {
            Thread.sleep(10000); // 長時間タスク
            return "完了";
        });

        Thread.sleep(1000);

        // cancel(mayInterruptIfRunning):
        // true: 実行中のタスクに割り込みを送る
        // false: 実行中のタスクはそのまま、ただしgetはCancellationException
        boolean cancelled = future.cancel(true);
        System.out.println("キャンセル成功: " + cancelled);
        System.out.println("キャンセル済み: " + future.isCancelled()); // true
        System.out.println("完了: " + future.isDone()); // true（キャンセルも「完了」扱い）

        executor.shutdown();
    }
}
\`\`\`

### 試験のポイント

- \`Callable\` は戻り値を持ち、チェック例外をスロー可能（\`Runnable\` は不可）
- \`Future.get()\` はタスク完了までブロックする
- \`Future.get()\` でタスク内の例外は \`ExecutionException\` にラップされる
- \`invokeAll()\` は全タスク完了を待ち、\`invokeAny()\` は最初の完了結果を返す
- キャンセルされた \`Future\` は \`isDone()\` が \`true\` を返す`,
    },
    {
      id: "23-3",
      title: "CompletableFuture",
      content: `## CompletableFuture

\`CompletableFuture\` はJava 8で導入された非同期プログラミングのための強力なクラスです。
従来の \`Future\` では結果の取得時にブロックが必要でしたが、\`CompletableFuture\` はコールバック方式で非同期処理を連鎖（チェイン）させることができます。

### 基本的な使い方

\`\`\`java
import java.util.concurrent.CompletableFuture;

public class CompletableFutureBasic {
    public static void main(String[] args) throws Exception {
        // supplyAsync: 戻り値ありの非同期タスク
        CompletableFuture<String> future = CompletableFuture.supplyAsync(() -> {
            try { Thread.sleep(1000); } catch (InterruptedException e) {
                Thread.currentThread().interrupt();
            }
            return "非同期処理の結果";
        });

        // runAsync: 戻り値なしの非同期タスク
        CompletableFuture<Void> voidFuture = CompletableFuture.runAsync(() -> {
            System.out.println("戻り値なしの非同期処理");
        });

        // 結果を取得（ブロック）
        String result = future.get();
        System.out.println(result); // "非同期処理の結果"

        // completedFuture: 既に完了した状態のFutureを生成
        CompletableFuture<String> completed = CompletableFuture.completedFuture("即座に完了");
        System.out.println(completed.get()); // "即座に完了"
    }
}
\`\`\`

### コールバックによる処理の連鎖

\`CompletableFuture\` の大きな利点は、\`thenApply\`、\`thenAccept\`、\`thenRun\` などで処理をチェインできることです。

\`\`\`java
import java.util.concurrent.CompletableFuture;

public class CompletableFutureChain {
    public static void main(String[] args) throws Exception {
        CompletableFuture<String> future = CompletableFuture.supplyAsync(() -> {
                return "Hello";
            })
            // thenApply: 前の結果を変換して新しい値を返す（Function）
            .thenApply(s -> s + ", World")
            // thenApply をさらに連鎖
            .thenApply(String::toUpperCase);

        System.out.println(future.get()); // "HELLO, WORLD"

        // thenAccept: 前の結果を消費する（Consumer、戻り値なし）
        CompletableFuture<Void> accepted = CompletableFuture.supplyAsync(() -> 42)
            .thenAccept(value -> System.out.println("値: " + value));

        // thenRun: 前の結果を使わず、単に処理を実行する（Runnable）
        CompletableFuture<Void> ran = CompletableFuture.supplyAsync(() -> "data")
            .thenRun(() -> System.out.println("処理完了"));

        // 完了を待つ
        accepted.join();
        ran.join();
    }
}
\`\`\`

### 非同期コールバックとスレッド制御

\`Async\` サフィックスが付いたメソッドは別のスレッドでコールバックを実行します。

\`\`\`java
import java.util.concurrent.*;

public class AsyncCallbackDemo {
    public static void main(String[] args) throws Exception {
        ExecutorService executor = Executors.newFixedThreadPool(2);

        CompletableFuture<String> future = CompletableFuture.supplyAsync(() -> {
            System.out.println("supplyAsync: " + Thread.currentThread().getName());
            return "結果";
        })
        // thenApply: 前のタスクと同じスレッドで実行（可能性がある）
        .thenApply(s -> {
            System.out.println("thenApply: " + Thread.currentThread().getName());
            return s + "加工";
        })
        // thenApplyAsync: 別のスレッドで実行
        .thenApplyAsync(s -> {
            System.out.println("thenApplyAsync: " + Thread.currentThread().getName());
            return s + "非同期加工";
        })
        // thenApplyAsync(fn, executor): 指定したExecutorで実行
        .thenApplyAsync(s -> {
            System.out.println("thenApplyAsync(executor): " + Thread.currentThread().getName());
            return s + "指定Executor";
        }, executor);

        System.out.println(future.get());
        executor.shutdown();
    }
}
\`\`\`

### 複数のCompletableFutureの合成

\`\`\`java
import java.util.concurrent.CompletableFuture;

public class CompletableFutureCombine {
    public static void main(String[] args) throws Exception {
        CompletableFuture<String> future1 = CompletableFuture.supplyAsync(() -> "Hello");
        CompletableFuture<String> future2 = CompletableFuture.supplyAsync(() -> "World");

        // thenCombine: 2つのFutureの結果を合成
        CompletableFuture<String> combined = future1.thenCombine(future2,
            (s1, s2) -> s1 + " " + s2);
        System.out.println(combined.get()); // "Hello World"

        // thenCompose: Futureの結果を使って次のFutureを生成（flatMap相当）
        CompletableFuture<String> composed = CompletableFuture.supplyAsync(() -> "userId123")
            .thenCompose(userId -> fetchUserName(userId));
        System.out.println(composed.get());

        // allOf: すべてのFutureの完了を待つ
        CompletableFuture<Void> all = CompletableFuture.allOf(future1, future2);
        all.join();
        System.out.println("すべて完了");

        // anyOf: いずれか1つのFutureの完了を待つ
        CompletableFuture<Object> any = CompletableFuture.anyOf(future1, future2);
        System.out.println("最初に完了: " + any.get());
    }

    static CompletableFuture<String> fetchUserName(String userId) {
        return CompletableFuture.supplyAsync(() -> "ユーザー名(" + userId + ")");
    }
}
\`\`\`

### 例外処理

\`\`\`java
import java.util.concurrent.CompletableFuture;

public class CompletableFutureException {
    public static void main(String[] args) throws Exception {
        // exceptionally: 例外発生時の代替値を提供
        CompletableFuture<String> future1 = CompletableFuture.supplyAsync(() -> {
            throw new RuntimeException("エラー発生");
        }).exceptionally(ex -> {
            System.out.println("例外: " + ex.getMessage());
            return "デフォルト値";
        });
        System.out.println(future1.get()); // "デフォルト値"

        // handle: 正常・異常の両方を処理（BiFunction）
        CompletableFuture<String> future2 = CompletableFuture.supplyAsync(() -> {
            if (Math.random() > 0.5) throw new RuntimeException("失敗");
            return "成功";
        }).handle((result, ex) -> {
            if (ex != null) return "エラー回復: " + ex.getMessage();
            return "正常: " + result;
        });
        System.out.println(future2.get());
    }
}
\`\`\`

### 試験のポイント

- \`supplyAsync\` は戻り値あり、\`runAsync\` は戻り値なし
- \`thenApply\`（変換）、\`thenAccept\`（消費）、\`thenRun\`（実行のみ）の違い
- \`thenCompose\` は \`flatMap\` 相当、\`thenCombine\` は2つの結果を合成
- \`Async\` 付きメソッドは別スレッドで実行される
- \`allOf\` は全完了待ち、\`anyOf\` はいずれか1つの完了待ち`,
    },
    {
      id: "23-4",
      title: "並行コレクション（ConcurrentHashMap等）",
      content: `## 並行コレクション（ConcurrentHashMap等）

マルチスレッド環境では、通常のコレクション（\`ArrayList\`、\`HashMap\` など）をそのまま使うとデータの不整合や \`ConcurrentModificationException\` が発生する可能性があります。
\`java.util.concurrent\` パッケージには、スレッドセーフなコレクションクラスが用意されています。

### synchronizedコレクション vs 並行コレクション

\`\`\`java
import java.util.*;
import java.util.concurrent.*;

public class ConcurrentCollectionCompare {
    public static void main(String[] args) {
        // 方法1: Collections.synchronizedXxx（全体をロック、パフォーマンスが低い）
        List<String> syncList = Collections.synchronizedList(new ArrayList<>());
        Map<String, Integer> syncMap = Collections.synchronizedMap(new HashMap<>());

        // 方法2: 並行コレクション（部分ロックや非ブロッキング、高パフォーマンス）
        List<String> concList = new CopyOnWriteArrayList<>();
        Map<String, Integer> concMap = new ConcurrentHashMap<>();

        // synchronizedコレクションのイテレーション（手動で同期が必要）
        synchronized (syncList) {
            for (String s : syncList) {
                // 安全にイテレーション
            }
        }

        // 並行コレクションのイテレーション（同期不要）
        for (String s : concList) {
            // CopyOnWriteArrayListはスナップショットでイテレーション
        }
    }
}
\`\`\`

### ConcurrentHashMap

\`ConcurrentHashMap\` は最もよく使われる並行コレクションです。内部的にセグメント（バケット）単位でロックを行うため、高い並行性を実現します。

\`\`\`java
import java.util.concurrent.ConcurrentHashMap;

public class ConcurrentHashMapDemo {
    public static void main(String[] args) {
        ConcurrentHashMap<String, Integer> map = new ConcurrentHashMap<>();

        // 基本操作（通常のMapと同じ）
        map.put("apple", 100);
        map.put("banana", 200);
        map.put("cherry", 300);

        // putIfAbsent: キーが存在しない場合のみ追加（アトミック操作）
        map.putIfAbsent("apple", 999);  // 既にあるので追加されない
        map.putIfAbsent("date", 400);   // 新規追加
        System.out.println(map.get("apple")); // 100

        // compute: キーに対する値をアトミックに計算
        map.compute("apple", (key, val) -> val == null ? 1 : val + 50);
        System.out.println(map.get("apple")); // 150

        // merge: 既存値と新しい値をアトミックにマージ
        map.merge("banana", 100, Integer::sum);
        System.out.println(map.get("banana")); // 300

        // forEach: 並行安全なイテレーション
        map.forEach((key, value) ->
            System.out.println(key + " = " + value));

        // ConcurrentHashMap は null キー・null 値を許容しない
        // map.put(null, 100);   // NullPointerException
        // map.put("key", null); // NullPointerException
    }
}
\`\`\`

### CopyOnWriteArrayList / CopyOnWriteArraySet

書き込みの際に内部配列のコピーを作成するため、読み取りが多く書き込みが少ないケースに適しています。

\`\`\`java
import java.util.concurrent.CopyOnWriteArrayList;
import java.util.concurrent.CopyOnWriteArraySet;

public class CopyOnWriteDemo {
    public static void main(String[] args) {
        CopyOnWriteArrayList<String> list = new CopyOnWriteArrayList<>();
        list.add("A");
        list.add("B");
        list.add("C");

        // イテレーション中に変更してもConcurrentModificationExceptionが発生しない
        for (String s : list) {
            System.out.println(s);
            if (s.equals("B")) {
                list.add("D"); // イテレーション中のリスト変更はOK
                // ただし、このイテレーションでは"D"は見えない
                // （スナップショットに対してイテレーションしているため）
            }
        }
        System.out.println("変更後: " + list); // [A, B, C, D]

        // CopyOnWriteArraySet も同様の特性
        CopyOnWriteArraySet<String> set = new CopyOnWriteArraySet<>();
        set.add("X");
        set.add("Y");
        set.add("X"); // 重複は追加されない
        System.out.println(set); // [X, Y]
    }
}
\`\`\`

### BlockingQueue

プロデューサー・コンシューマーパターンに適したスレッドセーフなキューです。

\`\`\`java
import java.util.concurrent.*;

public class BlockingQueueDemo {
    public static void main(String[] args) {
        // 容量制限ありのBlockingQueue
        BlockingQueue<String> queue = new LinkedBlockingQueue<>(5);

        // プロデューサースレッド
        new Thread(() -> {
            try {
                for (int i = 0; i < 10; i++) {
                    queue.put("アイテム" + i); // キューが満杯なら待機
                    System.out.println("生産: アイテム" + i);
                }
            } catch (InterruptedException e) {
                Thread.currentThread().interrupt();
            }
        }).start();

        // コンシューマースレッド
        new Thread(() -> {
            try {
                for (int i = 0; i < 10; i++) {
                    String item = queue.take(); // キューが空なら待機
                    System.out.println("消費: " + item);
                    Thread.sleep(500);
                }
            } catch (InterruptedException e) {
                Thread.currentThread().interrupt();
            }
        }).start();
    }
}
\`\`\`

### 試験のポイント

| コレクション | 特徴 | 適用場面 |
|:---|:---|:---|
| \`ConcurrentHashMap\` | セグメントロック、nullキー/値不可 | 読み書きが頻繁 |
| \`CopyOnWriteArrayList\` | 書き込み時にコピー | 読み取りが多い |
| \`CopyOnWriteArraySet\` | 書き込み時にコピー、重複不可 | 読み取りが多い |
| \`LinkedBlockingQueue\` | put/takeでブロック | プロデューサー/コンシューマー |

- \`ConcurrentHashMap\` は \`null\` キー・\`null\` 値を許容しない（\`HashMap\` と異なる）
- \`CopyOnWriteArrayList\` のイテレーターはスナップショットで動作する
- \`BlockingQueue\` の \`put()\` と \`take()\` はブロック操作`,
    },
    {
      id: "23-5",
      title: "アトミック変数とLock",
      content: `## アトミック変数とLock

\`synchronized\` ブロック以外にも、Javaにはより細かい並行制御の仕組みとして、アトミック変数と \`Lock\` インターフェースが用意されています。
これらは高パフォーマンスかつ柔軟なスレッド間の排他制御を実現します。

### アトミック変数

\`java.util.concurrent.atomic\` パッケージには、CAS（Compare-And-Swap）操作によりロックなしでスレッドセーフな更新を行うクラスがあります。

\`\`\`java
import java.util.concurrent.atomic.*;

public class AtomicDemo {
    // 通常のintはスレッドセーフではない
    // private int count = 0;

    // AtomicIntegerを使えばロックなしでスレッドセーフ
    private AtomicInteger count = new AtomicInteger(0);

    public void increment() {
        count.incrementAndGet(); // アトミックにインクリメント
    }

    public int getCount() {
        return count.get();
    }

    public static void main(String[] args) throws InterruptedException {
        AtomicDemo demo = new AtomicDemo();

        // 複数スレッドで同時にインクリメント
        Thread[] threads = new Thread[10];
        for (int i = 0; i < 10; i++) {
            threads[i] = new Thread(() -> {
                for (int j = 0; j < 1000; j++) {
                    demo.increment();
                }
            });
            threads[i].start();
        }

        for (Thread t : threads) {
            t.join();
        }

        System.out.println("最終カウント: " + demo.getCount()); // 常に10000
    }
}
\`\`\`

### アトミック変数の主要な操作

\`\`\`java
import java.util.concurrent.atomic.*;

public class AtomicOperations {
    public static void main(String[] args) {
        AtomicInteger ai = new AtomicInteger(10);

        // get / set
        System.out.println(ai.get());            // 10
        ai.set(20);

        // getAndSet: 現在の値を取得し、新しい値を設定
        int old = ai.getAndSet(30);              // old=20, ai=30

        // incrementAndGet / getAndIncrement
        int after = ai.incrementAndGet();         // ai=31, after=31
        int before = ai.getAndIncrement();        // before=31, ai=32

        // decrementAndGet / getAndDecrement
        ai.decrementAndGet();                     // ai=31

        // addAndGet / getAndAdd
        ai.addAndGet(5);                          // ai=36

        // compareAndSet: 期待値と一致すれば更新（CAS操作）
        boolean updated = ai.compareAndSet(36, 100);  // true, ai=100
        boolean failed = ai.compareAndSet(36, 200);   // false, ai=100

        // updateAndGet: 関数を適用して更新
        ai.updateAndGet(x -> x * 2);             // ai=200

        // accumulateAndGet: 現在値と引数に関数を適用
        ai.accumulateAndGet(50, Integer::sum);    // ai=250

        // AtomicLong, AtomicBoolean, AtomicReference も同様のAPI
        AtomicLong al = new AtomicLong(100L);
        AtomicBoolean ab = new AtomicBoolean(true);
        AtomicReference<String> ar = new AtomicReference<>("初期値");
        ar.compareAndSet("初期値", "更新値");
    }
}
\`\`\`

### ReentrantLock

\`java.util.concurrent.locks.ReentrantLock\` は \`synchronized\` に代わる柔軟なロック機構です。

\`\`\`java
import java.util.concurrent.locks.ReentrantLock;

public class ReentrantLockDemo {
    private final ReentrantLock lock = new ReentrantLock();
    private int balance = 1000;

    public void withdraw(int amount) {
        lock.lock(); // ロックを取得
        try {
            if (balance >= amount) {
                Thread.sleep(100); // 処理のシミュレーション
                balance -= amount;
                System.out.println(Thread.currentThread().getName()
                    + " 出金: " + amount + ", 残高: " + balance);
            } else {
                System.out.println("残高不足");
            }
        } catch (InterruptedException e) {
            Thread.currentThread().interrupt();
        } finally {
            lock.unlock(); // 必ずfinallyでアンロック
        }
    }

    // tryLock: ロック取得を試みる（取得できなければすぐに戻る）
    public boolean tryWithdraw(int amount) {
        if (lock.tryLock()) {
            try {
                balance -= amount;
                return true;
            } finally {
                lock.unlock();
            }
        }
        return false; // ロックを取得できなかった
    }
}
\`\`\`

### ReadWriteLock

読み取りと書き込みで異なるロックを使い分け、読み取りの並行性を高めます。

\`\`\`java
import java.util.concurrent.locks.*;
import java.util.*;

public class ReadWriteLockDemo {
    private final ReadWriteLock rwLock = new ReentrantReadWriteLock();
    private final Lock readLock = rwLock.readLock();
    private final Lock writeLock = rwLock.writeLock();
    private final Map<String, String> cache = new HashMap<>();

    // 複数スレッドが同時に読み取り可能
    public String get(String key) {
        readLock.lock();
        try {
            return cache.get(key);
        } finally {
            readLock.unlock();
        }
    }

    // 書き込みは排他的（読み取りも書き込みもブロック）
    public void put(String key, String value) {
        writeLock.lock();
        try {
            cache.put(key, value);
        } finally {
            writeLock.unlock();
        }
    }
}
\`\`\`

### synchronizedとLockの比較

| 特徴 | synchronized | ReentrantLock |
|:---|:---|:---|
| ロック取得 | 自動 | 手動（\`lock()\`） |
| ロック解放 | 自動（ブロック終了時） | 手動（\`unlock()\`、finallyで） |
| タイムアウト | 不可 | 可能（\`tryLock(time, unit)\`） |
| 割り込み対応 | 不可 | 可能（\`lockInterruptibly()\`） |
| 公平性制御 | 不可 | 可能（\`new ReentrantLock(true)\`） |
| 条件変数 | 1つ（\`wait/notify\`） | 複数（\`newCondition()\`） |

### 試験のポイント

- アトミック変数はCAS操作によりロックなしでスレッドセーフ
- \`compareAndSet\` は期待値が一致したときのみ更新する
- \`ReentrantLock\` は必ず \`finally\` ブロックで \`unlock()\` すること
- \`ReadWriteLock\` は読み取りロック同士は共有可能、書き込みロックは排他的
- \`tryLock()\` はロック取得失敗時にブロックしない点が \`synchronized\` との大きな違い`,
    },
  ],
};
