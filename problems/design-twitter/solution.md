## Approach

Store tweets in one chronological list and maintain a set of followees for each user. For a news-feed request, scan tweets from newest to oldest, collecting tweets from the user or a followed author until the feed contains 10 entries.

## Complexity Analysis

- **Time Complexity:** O(Q * T) in the worst case, where `Q` is the number of operations and `T` is the number of posted tweets; since `T <= Q`, this is O(Q^2).
- **Space Complexity:** O(T + F + Q), where `F` is the number of active follow relationships and the O(Q) term accounts for returned feed rows.

## Implementation

```python
from typing import Dict, List, Set, Tuple


class Solution:
    def runTwitter(self, operations: List[str], args: List[List[int]]) -> List[List[int]]:
        tweets: List[Tuple[int, int]] = []
        following: Dict[int, Set[int]] = {}
        feeds: List[List[int]] = []

        for operation, values in zip(operations, args):
            if operation == "postTweet":
                tweets.append((values[0], values[1]))
            elif operation == "follow":
                following.setdefault(values[0], set()).add(values[1])
            elif operation == "unfollow":
                following.get(values[0], set()).discard(values[1])
            elif operation == "getNewsFeed":
                user_id = values[0]
                followees = following.get(user_id, set())
                feed = []
                for author, tweet_id in reversed(tweets):
                    if author == user_id or author in followees:
                        feed.append(tweet_id)
                        if len(feed) == 10:
                            break
                feeds.append(feed)
        return feeds
```

## Java Solution

```java
import java.util.*;

class Solution {
    public int[][] runTwitter(String[] operations, int[][] args) {
        Twitter twitter = null;
        List<int[]> feeds = new ArrayList<>();

        for (int i = 0; i < operations.length; i++) {
            String operation = operations[i];
            if (operation.equals("Twitter")) {
                twitter = new Twitter();
            } else if (operation.equals("postTweet")) {
                twitter.postTweet(args[i][0], args[i][1]);
            } else if (operation.equals("getNewsFeed")) {
                feeds.add(twitter.getNewsFeed(args[i][0]));
            } else if (operation.equals("follow")) {
                twitter.follow(args[i][0], args[i][1]);
            } else if (operation.equals("unfollow")) {
                twitter.unfollow(args[i][0], args[i][1]);
            }
        }

        return feeds.toArray(new int[feeds.size()][]);
    }

    private static final class Twitter {
        private final Map<Integer, List<Tweet>> tweetsByUser = new HashMap<>();
        private final Map<Integer, Set<Integer>> following = new HashMap<>();
        private int timestamp = 0;

        void postTweet(int userId, int tweetId) {
            tweetsByUser.computeIfAbsent(userId, ignored -> new ArrayList<>())
                    .add(new Tweet(tweetId, timestamp++));
        }

        int[] getNewsFeed(int userId) {
            Set<Integer> authors = new HashSet<>(following.getOrDefault(userId, Collections.emptySet()));
            authors.add(userId);

            PriorityQueue<Cursor> newest = new PriorityQueue<>((a, b) ->
                    Integer.compare(b.current().timestamp, a.current().timestamp));
            for (int author : authors) {
                List<Tweet> tweets = tweetsByUser.get(author);
                if (tweets != null && !tweets.isEmpty()) {
                    newest.offer(new Cursor(tweets, tweets.size() - 1));
                }
            }

            int[] buffer = new int[10];
            int size = 0;
            while (size < 10 && !newest.isEmpty()) {
                Cursor cursor = newest.poll();
                buffer[size++] = cursor.current().tweetId;
                cursor.index--;
                if (cursor.index >= 0) newest.offer(cursor);
            }
            return Arrays.copyOf(buffer, size);
        }

        void follow(int followerId, int followeeId) {
            following.computeIfAbsent(followerId, ignored -> new HashSet<>()).add(followeeId);
        }

        void unfollow(int followerId, int followeeId) {
            Set<Integer> followees = following.get(followerId);
            if (followees != null) followees.remove(followeeId);
        }
    }

    private static final class Tweet {
        final int tweetId;
        final int timestamp;

        Tweet(int tweetId, int timestamp) {
            this.tweetId = tweetId;
            this.timestamp = timestamp;
        }
    }

    private static final class Cursor {
        final List<Tweet> tweets;
        int index;

        Cursor(List<Tweet> tweets, int index) {
            this.tweets = tweets;
            this.index = index;
        }

        Tweet current() {
            return tweets.get(index);
        }
    }
}
```
