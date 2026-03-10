import { useState, useEffect } from "react";

const TEMPLATES = [{
    id: "two_ptr_single", category: "Arrays", name: "Two Pointers: One Input, Opposite Ends",
    cpp: `int fn(vector<int>& arr) {
    int left = 0;
    int right = int(arr.size()) - 1;
    int ans = 0;

    while (left < right) {
        // do some logic here with left and right
        if (CONDITION) {
            left++;
        } else {
            right--;
        }
    }

    return ans;
}`,
    python: `def fn(arr: list) -> int:
    left = 0
    right = len(arr) - 1
    ans = 0

    while left < right:
        # do some logic here with left and right
        if CONDITION:
            left += 1
        else:
            right -= 1

    return ans`,
    java: `int fn(int[] arr) {
    int left = 0;
    int right = arr.length - 1;
    int ans = 0;

    while (left < right) {
        // do some logic here with left and right
        if (CONDITION) {
            left++;
        } else {
            right--;
        }
    }

    return ans;
}`
  },
  {
    id: "two_ptr_two", category: "Arrays", name: "Two Pointers: Two Inputs, Exhaust Both",
    cpp: `int fn(vector<int>& arr1, vector<int>& arr2) {
    int i = 0, j = 0, ans = 0;

    while (i < arr1.size() && j < arr2.size()) {
        // do some logic here
        if (CONDITION) {
            i++;
        } else {
            j++;
        }
    }

    while (i < arr1.size()) {
        // do logic
        i++;
    }

    while (j < arr2.size()) {
        // do logic
        j++;
    }

    return ans;
}`,
    python: `def fn(arr1: list, arr2: list) -> int:
    i = j = ans = 0

    while i < len(arr1) and j < len(arr2):
        # do some logic here
        if CONDITION:
            i += 1
        else:
            j += 1

    while i < len(arr1):
        # do logic
        i += 1

    while j < len(arr2):
        # do logic
        j += 1

    return ans`,
    java: `int fn(int[] arr1, int[] arr2) {
    int i = 0, j = 0, ans = 0;

    while (i < arr1.length && j < arr2.length) {
        // do some logic here
        if (CONDITION) {
            i++;
        } else {
            j++;
        }
    }

    while (i < arr1.length) {
        // do logic
        i++;
    }

    while (j < arr2.length) {
        // do logic
        j++;
    }

    return ans;
}`
  },
  {
    id: "sliding_window", category: "Arrays", name: "Sliding Window: Variable Size",
    cpp: `int fn(vector<int>& arr) {
    int left = 0, ans = 0, curr = 0;

    for (int right = 0; right < arr.size(); right++) {
        // do logic here to add arr[right] to curr

        while (WINDOW_CONDITION_BROKEN) {
            // remove arr[left] from curr
            left++;
        }

        // update ans
    }

    return ans;
}`,
    python: `def fn(arr: list) -> int:
    left = ans = curr = 0

    for right in range(len(arr)):
        # do logic here to add arr[right] to curr

        while WINDOW_CONDITION_BROKEN:
            # remove arr[left] from curr
            left += 1

        # update ans

    return ans`,
    java: `int fn(int[] arr) {
    int left = 0, ans = 0, curr = 0;

    for (int right = 0; right < arr.length; right++) {
        // do logic here to add arr[right] to curr

        while (WINDOW_CONDITION_BROKEN) {
            // remove arr[left] from curr
            left++;
        }

        // update ans
    }

    return ans;
}`
  },
  {
    id: "sliding_window_fixed", category: "Arrays", name: "Sliding Window: Fixed Size",
    cpp: `int fn(vector<int>& arr, int k) {
    // build the first window
    int curr = 0;
    for (int i = 0; i < k; i++) {
        curr += arr[i];
    }

    int ans = curr;
    for (int i = k; i < arr.size(); i++) {
        curr += arr[i];
        curr -= arr[i - k];
        ans = max(ans, curr);
    }

    return ans;
}`,
    python: `def fn(arr: list, k: int) -> int:
    # build the first window
    curr = sum(arr[:k])
    ans = curr

    for i in range(k, len(arr)):
        curr += arr[i]
        curr -= arr[i - k]
        ans = max(ans, curr)

    return ans`,
    java: `int fn(int[] arr, int k) {
    // build the first window
    int curr = 0;
    for (int i = 0; i < k; i++) {
        curr += arr[i];
    }

    int ans = curr;
    for (int i = k; i < arr.length; i++) {
        curr += arr[i];
        curr -= arr[i - k];
        ans = Math.max(ans, curr);
    }

    return ans;
}`
  },

  // ─── Strings ────────────────────────────────────────────────────────────────
  {
    id: "subarray_max_sum", category: "Arrays", name: "Max Subarray Sum (Kadane's)",
    cpp: `int fn(vector<int>& arr) {
    int maxSum = arr[0];
    int curr = arr[0];

    for (int i = 1; i < arr.size(); i++) {
        curr = max(arr[i], curr + arr[i]);
        maxSum = max(maxSum, curr);
    }

    return maxSum;
}`,
    python: `def fn(arr: list) -> int:
    max_sum = arr[0]
    curr = arr[0]

    for i in range(1, len(arr)):
        curr = max(arr[i], curr + arr[i])
        max_sum = max(max_sum, curr)

    return max_sum`,
    java: `int fn(int[] arr) {
    int maxSum = arr[0];
    int curr = arr[0];

    for (int i = 1; i < arr.length; i++) {
        curr = Math.max(arr[i], curr + arr[i]);
        maxSum = Math.max(maxSum, curr);
    }

    return maxSum;
}`
  },
  {
    id: "subarray_longest", category: "Arrays", name: "Longest Subarray Matching Condition",
    cpp: `// Returns the length of the longest subarray satisfying a condition
int fn(vector<int>& arr) {
    int left = 0, ans = 0, curr = 0;

    for (int right = 0; right < arr.size(); right++) {
        // add arr[right] to window, update curr

        while (WINDOW_CONDITION_BROKEN) {
            // remove arr[left] from curr
            left++;
        }

        ans = max(ans, right - left + 1);
    }

    return ans;
}`,
    python: `# Returns the length of the longest subarray satisfying a condition
def fn(arr: list) -> int:
    left = ans = curr = 0

    for right in range(len(arr)):
        # add arr[right] to window, update curr

        while WINDOW_CONDITION_BROKEN:
            # remove arr[left] from curr
            left += 1

        ans = max(ans, right - left + 1)

    return ans`,
    java: `// Returns the length of the longest subarray satisfying a condition
int fn(int[] arr) {
    int left = 0, ans = 0, curr = 0;

    for (int right = 0; right < arr.length; right++) {
        // add arr[right] to window, update curr

        while (WINDOW_CONDITION_BROKEN) {
            // remove arr[left] from curr
            left++;
        }

        ans = Math.max(ans, right - left + 1);
    }

    return ans;
}`
  },
  {
    id: "subarray_shortest", category: "Arrays", name: "Shortest Subarray Matching Condition",
    cpp: `// Returns the length of the shortest subarray satisfying a condition
int fn(vector<int>& arr) {
    int left = 0, ans = INT_MAX, curr = 0;

    for (int right = 0; right < arr.size(); right++) {
        // add arr[right] to window, update curr

        while (WINDOW_CONDITION_MET) {
            ans = min(ans, right - left + 1);
            // remove arr[left] from curr
            left++;
        }
    }

    return ans == INT_MAX ? 0 : ans;
}`,
    python: `# Returns the length of the shortest subarray satisfying a condition
def fn(arr: list) -> int:
    left = curr = 0
    ans = float('inf')

    for right in range(len(arr)):
        # add arr[right] to window, update curr

        while WINDOW_CONDITION_MET:
            ans = min(ans, right - left + 1)
            # remove arr[left] from curr
            left += 1

    return 0 if ans == float('inf') else ans`,
    java: `// Returns the length of the shortest subarray satisfying a condition
int fn(int[] arr) {
    int left = 0, ans = Integer.MAX_VALUE, curr = 0;

    for (int right = 0; right < arr.length; right++) {
        // add arr[right] to window, update curr

        while (WINDOW_CONDITION_MET) {
            ans = Math.min(ans, right - left + 1);
            // remove arr[left] from curr
            left++;
        }
    }

    return ans == Integer.MAX_VALUE ? 0 : ans;
}`
  },
  {
    id: "subarray_count_atmost", category: "Arrays", name: "Number of Subarrays Exact K (At Most K Pattern)",
    cpp: `// WHEN TO USE: only works when the window metric is monotonically non-decreasing
// as the window grows (e.g. count of distinct elements, count of odds).
// FAILS with negative numbers or any metric that can fluctuate up and down —
// use the Hashmap Pattern instead for those cases.
//
// Count subarrays where condition holds for AT MOST k
// Every time window is valid, right - left + 1 new valid subarrays end at right
int atMost(vector<int>& arr, int k) {
    int left = 0, ans = 0, curr = 0;

    for (int right = 0; right < arr.size(); right++) {
        // add arr[right] to window, update curr

        while (curr > k) {
            // remove arr[left] from curr
            left++;
        }

        ans += right - left + 1; // all subarrays ending at right
    }

    return ans;
}

// Count subarrays where condition holds for EXACTLY k:
// exactly(k) = atMost(k) - atMost(k - 1)
int fn(vector<int>& arr, int k) {
    return atMost(arr, k) - atMost(arr, k - 1);
}`,
    python: `# WHEN TO USE: only works when the window metric is monotonically non-decreasing
# as the window grows (e.g. count of distinct elements, count of odds).
# FAILS with negative numbers or any metric that can fluctuate up and down —
# use the Hashmap Pattern instead for those cases.
#
# Count subarrays where condition holds for AT MOST k
# Every time window is valid, right - left + 1 new valid subarrays end at right
def at_most(arr: list, k: int) -> int:
    left = ans = curr = 0

    for right in range(len(arr)):
        # add arr[right] to window, update curr

        while curr > k:
            # remove arr[left] from curr
            left += 1

        ans += right - left + 1  # all subarrays ending at right

    return ans

# Count subarrays where condition holds for EXACTLY k:
# exactly(k) = at_most(k) - at_most(k - 1)
def fn(arr: list, k: int) -> int:
    return at_most(arr, k) - at_most(arr, k - 1)`,
    java: `// WHEN TO USE: only works when the window metric is monotonically non-decreasing
// as the window grows (e.g. count of distinct elements, count of odds).
// FAILS with negative numbers or any metric that can fluctuate up and down —
// use the Hashmap Pattern instead for those cases.
//
// Count subarrays where condition holds for AT MOST k
// Every time window is valid, right - left + 1 new valid subarrays end at right
int atMost(int[] arr, int k) {
    int left = 0, ans = 0, curr = 0;

    for (int right = 0; right < arr.length; right++) {
        // add arr[right] to window, update curr

        while (curr > k) {
            // remove arr[left] from curr
            left++;
        }

        ans += right - left + 1; // all subarrays ending at right
    }

    return ans;
}

// Count subarrays where condition holds for EXACTLY k:
// exactly(k) = atMost(k) - atMost(k - 1)
int fn(int[] arr, int k) {
    return atMost(arr, k) - atMost(arr, k - 1);
}`
  },
  {
    id: "prefix_sum_hashmap", category: "Arrays", name: "Number of Subarrays Exact K (Hashmap Pattern)",
    cpp: `int fn(vector<int>& arr, int k) {
    unordered_map<int, int> counts;
    counts[0] = 1;
    int ans = 0, curr = 0;

    for (int num: arr) {
        curr += num;
        ans += counts[curr - k];
        counts[curr]++;
    }

    return ans;
}`,
    python: `# WHEN TO USE: works even with negative numbers or non-monotonic metrics
# because it doesn't rely on a shrinkable window — it tracks prefix sums in a hashmap.
# Use this when At Most K pattern would fail (e.g. subarray sum = k with negatives).
from collections import defaultdict

def fn(arr: list, k: int) -> int:
    counts = defaultdict(int)
    counts[0] = 1
    ans = curr = 0

    for num in arr:
        curr += num
        ans += counts[curr - k]
        counts[curr] += 1

    return ans`,
    java: `int fn(int[] arr, int k) {
    Map<Integer, Integer> counts = new HashMap<>();
    counts.put(0, 1);
    int ans = 0, curr = 0;

    for (int num : arr) {
        curr += num;
        ans += counts.getOrDefault(curr - k, 0);
        counts.put(curr, counts.getOrDefault(curr, 0) + 1);
    }

    return ans;
}`
  },
  {
    id: "prefix_sum", category: "Arrays", name: "Build a Prefix Sum",
    cpp: `vector<int> fn(vector<int>& arr) {
    vector<int> prefix(arr.size());
    prefix[0] = arr[0];

    for (int i = 1; i < arr.size(); i++) {
        prefix[i] = prefix[i - 1] + arr[i];
    }

    return prefix;
}`,
    python: `def fn(arr: list) -> list:
    prefix = [0] * len(arr)
    prefix[0] = arr[0]

    for i in range(1, len(arr)):
        prefix[i] = prefix[i - 1] + arr[i]

    return prefix`,
    java: `int[] fn(int[] arr) {
    int[] prefix = new int[arr.length];
    prefix[0] = arr[0];

    for (int i = 1; i < arr.length; i++) {
        prefix[i] = prefix[i - 1] + arr[i];
    }

    return prefix;
}`
  },
  {
    id: "prefix_sum_range_query", category: "Arrays", name: "Prefix Sum: Range Query",
    cpp: `// Query sum of arr[left..right] inclusive
int rangeSum(vector<int>& arr, int left, int right) {
    vector<int> prefix(arr.size());
    prefix[0] = arr[0];

    for (int i = 1; i < arr.size(); i++) {
        prefix[i] = prefix[i - 1] + arr[i];
    }

    // Option A:
    if (left == 0) return prefix[right];
    return prefix[right] - prefix[left - 1];

    // Option B (equivalent):
    // return prefix[right] - prefix[left] + arr[left];
}`,
    python: `# Query sum of arr[left..right] inclusive
def range_sum(arr: list, left: int, right: int) -> int:
    prefix = [0] * len(arr)
    prefix[0] = arr[0]

    for i in range(1, len(arr)):
        prefix[i] = prefix[i - 1] + arr[i]

    # Option A:
    if left == 0:
        return prefix[right]
    return prefix[right] - prefix[left - 1]

    # Option B (equivalent):
    # return prefix[right] - prefix[left] + arr[left]`,
    java: `// Query sum of arr[left..right] inclusive
int rangeSum(int[] arr, int left, int right) {
    int[] prefix = new int[arr.length];
    prefix[0] = arr[0];

    for (int i = 1; i < arr.length; i++) {
        prefix[i] = prefix[i - 1] + arr[i];
    }

    // Option A:
    if (left == 0) return prefix[right];
    return prefix[right] - prefix[left - 1];

    // Option B (equivalent):
    // return prefix[right] - prefix[left] + arr[left];
}`
  },
  {
    id: "merge_intervals", category: "Arrays", name: "Merge Intervals",
    cpp: `vector<vector<int>> fn(vector<vector<int>>& intervals) {
    sort(intervals.begin(), intervals.end());
    vector<vector<int>> ans;
    ans.push_back(intervals[0]);

    for (int i = 1; i < intervals.size(); i++) {
        if (intervals[i][0] <= ans.back()[1]) {
            ans.back()[1] = max(ans.back()[1], intervals[i][1]);
        } else {
            ans.push_back(intervals[i]);
        }
    }

    return ans;
}`,
    python: `def fn(intervals: list) -> list:
    intervals.sort()
    ans = [intervals[0]]

    for i in range(1, len(intervals)):
        if intervals[i][0] <= ans[-1][1]:
            ans[-1][1] = max(ans[-1][1], intervals[i][1])
        else:
            ans.append(intervals[i])

    return ans`,
    java: `int[][] fn(int[][] intervals) {
    Arrays.sort(intervals, (a, b) -> a[0] - b[0]);
    List<int[]> ans = new ArrayList<>();
    ans.add(intervals[0]);

    for (int i = 1; i < intervals.length; i++) {
        if (intervals[i][0] <= ans.get(ans.size() - 1)[1]) {
            ans.get(ans.size() - 1)[1] = Math.max(ans.get(ans.size() - 1)[1], intervals[i][1]);
        } else {
            ans.add(intervals[i]);
        }
    }

    return ans.toArray(new int[0][]);
}`
  },
  {
    id: "cyclic_sort", category: "Arrays", name: "Cyclic Sort",
    cpp: `void fn(vector<int>& nums) {
    int i = 0;
    while (i < nums.size()) {
        int j = nums[i] - 1;
        if (nums[i] != nums[j]) {
            swap(nums[i], nums[j]);
        } else {
            i++;
        }
    }
}`,
    python: `def fn(nums: list) -> None:
    i = 0
    while i < len(nums):
        j = nums[i] - 1
        if nums[i] != nums[j]:
            nums[i], nums[j] = nums[j], nums[i]
        else:
            i += 1`,
    java: `void fn(int[] nums) {
    int i = 0;
    while (i < nums.length) {
        int j = nums[i] - 1;
        if (nums[i] != nums[j]) {
            int temp = nums[i];
            nums[i] = nums[j];
            nums[j] = temp;
        } else {
            i++;
        }
    }
}`
  },


  
  // ─── Arrays ─────────────────────────────────────────────────────────────────
  {
    id: "prefix_sum_2d", category: "Matrix", name: "Prefix Sum: 2D Matrix",
    cpp: `vector<vector<int>> build2DPrefix(vector<vector<int>>& matrix) {
    int m = matrix.size();
    int n = matrix[0].size();
    // prefix is (m+1) x (n+1) to allow easy 0-index base cases
    vector<vector<int>> prefix(m + 1, vector<int>(n + 1, 0));

    for (int i = 1; i <= m; i++) {
        for (int j = 1; j <= n; j++) {
            prefix[i][j] = matrix[i-1][j-1]
                         + prefix[i-1][j]
                         + prefix[i][j-1]
                         - prefix[i-1][j-1];
        }
    }

    return prefix;
}

// Query sum of submatrix (r1,c1) to (r2,c2) inclusive, 0-indexed
// Takes the original matrix, builds prefix internally
int query(vector<vector<int>>& matrix, int r1, int c1, int r2, int c2) {
    vector<vector<int>> prefix = build2DPrefix(matrix);
    return prefix[r2+1][c2+1]
         - prefix[r1][c2+1]
         - prefix[r2+1][c1]
         + prefix[r1][c1];
}`,
    python: `def build_2d_prefix(matrix: list) -> list:
    m, n = len(matrix), len(matrix[0])
    # prefix is (m+1) x (n+1) to allow easy 0-index base cases
    prefix = [[0] * (n + 1) for _ in range(m + 1)]

    for i in range(1, m + 1):
        for j in range(1, n + 1):
            prefix[i][j] = (matrix[i-1][j-1]
                          + prefix[i-1][j]
                          + prefix[i][j-1]
                          - prefix[i-1][j-1])

    return prefix

# Query sum of submatrix (r1,c1) to (r2,c2) inclusive, 0-indexed
# Takes the original matrix, builds prefix internally
def query(matrix: list, r1: int, c1: int, r2: int, c2: int) -> int:
    prefix = build_2d_prefix(matrix)
    return (prefix[r2+1][c2+1]
          - prefix[r1][c2+1]
          - prefix[r2+1][c1]
          + prefix[r1][c1])`,
    java: `int[][] build2DPrefix(int[][] matrix) {
    int m = matrix.length;
    int n = matrix[0].length;
    // prefix is (m+1) x (n+1) to allow easy 0-index base cases
    int[][] prefix = new int[m + 1][n + 1];

    for (int i = 1; i <= m; i++) {
        for (int j = 1; j <= n; j++) {
            prefix[i][j] = matrix[i-1][j-1]
                         + prefix[i-1][j]
                         + prefix[i][j-1]
                         - prefix[i-1][j-1];
        }
    }

    return prefix;
}

// Query sum of submatrix (r1,c1) to (r2,c2) inclusive, 0-indexed
// Takes the original matrix, builds prefix internally
int query(int[][] matrix, int r1, int c1, int r2, int c2) {
    int[][] prefix = build2DPrefix(matrix);
    return prefix[r2+1][c2+1]
         - prefix[r1][c2+1]
         - prefix[r2+1][c1]
         + prefix[r1][c1];
}`
  },
  {
    id: "matrix_transpose", category: "Matrix", name: "Transpose a Matrix",
    cpp: `void transpose(vector<vector<int>>& matrix) {
    int n = matrix.size();
    for (int i = 0; i < n; i++) {
        for (int j = i + 1; j < n; j++) {
            swap(matrix[i][j], matrix[j][i]);
        }
    }
}`,
    python: `def transpose(matrix: list) -> None:
    n = len(matrix)
    for i in range(n):
        for j in range(i + 1, n):
            matrix[i][j], matrix[j][i] = matrix[j][i], matrix[i][j]`,
    java: `void transpose(int[][] matrix) {
    int n = matrix.length;
    for (int i = 0; i < n; i++) {
        for (int j = i + 1; j < n; j++) {
            int temp = matrix[i][j];
            matrix[i][j] = matrix[j][i];
            matrix[j][i] = temp;
        }
    }
}`
  },
  {
    id: "matrix_rotate_90", category: "Matrix", name: "Rotate Matrix 90° Clockwise",
    cpp: `// Rotate 90° clockwise: transpose then reverse each row
void rotate(vector<vector<int>>& matrix) {
    int n = matrix.size();
    // Step 1: transpose
    for (int i = 0; i < n; i++) {
        for (int j = i + 1; j < n; j++) {
            swap(matrix[i][j], matrix[j][i]);
        }
    }
    // Step 2: reverse each row
    for (int i = 0; i < n; i++) {
        reverse(matrix[i].begin(), matrix[i].end());
    }
}`,
    python: `# Rotate 90° clockwise: transpose then reverse each row
def rotate(matrix: list) -> None:
    n = len(matrix)
    # Step 1: transpose
    for i in range(n):
        for j in range(i + 1, n):
            matrix[i][j], matrix[j][i] = matrix[j][i], matrix[i][j]
    # Step 2: reverse each row
    for row in matrix:
        row.reverse()`,
    java: `// Rotate 90° clockwise: transpose then reverse each row
void rotate(int[][] matrix) {
    int n = matrix.length;
    // Step 1: transpose
    for (int i = 0; i < n; i++) {
        for (int j = i + 1; j < n; j++) {
            int temp = matrix[i][j];
            matrix[i][j] = matrix[j][i];
            matrix[j][i] = temp;
        }
    }
    // Step 2: reverse each row
    for (int i = 0; i < n; i++) {
        for (int l = 0, r = n - 1; l < r; l++, r--) {
            int temp = matrix[i][l];
            matrix[i][l] = matrix[i][r];
            matrix[i][r] = temp;
        }
    }
}`
  },
  {
    id: "matrix_spiral", category: "Matrix", name: "Spiral Order Traversal",
    cpp: `vector<int> spiralOrder(vector<vector<int>>& matrix) {
    vector<int> result;
    int top = 0, bottom = matrix.size() - 1;
    int left = 0, right = matrix[0].size() - 1;

    while (top <= bottom && left <= right) {
        for (int col = left; col <= right; col++)
            result.push_back(matrix[top][col]);
        top++;

        for (int row = top; row <= bottom; row++)
            result.push_back(matrix[row][right]);
        right--;

        if (top <= bottom) {
            for (int col = right; col >= left; col--)
                result.push_back(matrix[bottom][col]);
            bottom--;
        }

        if (left <= right) {
            for (int row = bottom; row >= top; row--)
                result.push_back(matrix[row][left]);
            left++;
        }
    }

    return result;
}`,
    python: `def spiral_order(matrix: list) -> list:
    result = []
    top, bottom = 0, len(matrix) - 1
    left, right = 0, len(matrix[0]) - 1

    while top <= bottom and left <= right:
        for col in range(left, right + 1):
            result.append(matrix[top][col])
        top += 1

        for row in range(top, bottom + 1):
            result.append(matrix[row][right])
        right -= 1

        if top <= bottom:
            for col in range(right, left - 1, -1):
                result.append(matrix[bottom][col])
            bottom -= 1

        if left <= right:
            for row in range(bottom, top - 1, -1):
                result.append(matrix[row][left])
            left += 1

    return result`,
    java: `List<Integer> spiralOrder(int[][] matrix) {
    List<Integer> result = new ArrayList<>();
    int top = 0, bottom = matrix.length - 1;
    int left = 0, right = matrix[0].length - 1;

    while (top <= bottom && left <= right) {
        for (int col = left; col <= right; col++)
            result.add(matrix[top][col]);
        top++;

        for (int row = top; row <= bottom; row++)
            result.add(matrix[row][right]);
        right--;

        if (top <= bottom) {
            for (int col = right; col >= left; col--)
                result.add(matrix[bottom][col]);
            bottom--;
        }

        if (left <= right) {
            for (int row = bottom; row >= top; row--)
                result.add(matrix[row][left]);
            left++;
        }
    }

    return result;
}`
  },
  {
    id: "matrix_diagonal", category: "Matrix", name: "Diagonal Traversal",
    cpp: `// Traverse all diagonals top-right to bottom-left, alternating direction
vector<int> findDiagonalOrder(vector<vector<int>>& matrix) {
    int m = matrix.size(), n = matrix[0].size();
    vector<int> result;
    int row = 0, col = 0;

    for (int i = 0; i < m * n; i++) {
        result.push_back(matrix[row][col]);
        bool goingUp = (row + col) % 2 == 0;

        if (goingUp) {
            if (col == n - 1)      { row++; }
            else if (row == 0)     { col++; }
            else                   { row--; col++; }
        } else {
            if (row == m - 1)      { col++; }
            else if (col == 0)     { row++; }
            else                   { row++; col--; }
        }
    }

    return result;
}`,
    python: `# Traverse all diagonals top-right to bottom-left, alternating direction
def find_diagonal_order(matrix: list) -> list:
    m, n = len(matrix), len(matrix[0])
    result = []
    row = col = 0

    for _ in range(m * n):
        result.append(matrix[row][col])
        going_up = (row + col) % 2 == 0

        if going_up:
            if col == n - 1:   row += 1
            elif row == 0:     col += 1
            else:              row -= 1; col += 1
        else:
            if row == m - 1:   col += 1
            elif col == 0:     row += 1
            else:              row += 1; col -= 1

    return result`,
    java: `// Traverse all diagonals top-right to bottom-left, alternating direction
int[] findDiagonalOrder(int[][] matrix) {
    int m = matrix.length, n = matrix[0].length;
    int[] result = new int[m * n];
    int row = 0, col = 0;

    for (int i = 0; i < m * n; i++) {
        result[i] = matrix[row][col];
        boolean goingUp = (row + col) % 2 == 0;

        if (goingUp) {
            if (col == n - 1)      { row++; }
            else if (row == 0)     { col++; }
            else                   { row--; col++; }
        } else {
            if (row == m - 1)      { col++; }
            else if (col == 0)     { row++; }
            else                   { row++; col--; }
        }
    }

    return result;
}`
  },
  {
    id: "matrix_set_zeroes", category: "Matrix", name: "Set Matrix Zeroes",
    cpp: `// If cell is 0, set its entire row and column to 0. Do it in-place.
void setZeroes(vector<vector<int>>& matrix) {
    int m = matrix.size(), n = matrix[0].size();
    bool firstRowZero = false, firstColZero = false;

    // Check if first row/col need to be zeroed
    for (int j = 0; j < n; j++) if (matrix[0][j] == 0) firstRowZero = true;
    for (int i = 0; i < m; i++) if (matrix[i][0] == 0) firstColZero = true;

    // Use first row and col as markers
    for (int i = 1; i < m; i++)
        for (int j = 1; j < n; j++)
            if (matrix[i][j] == 0) { matrix[i][0] = 0; matrix[0][j] = 0; }

    // Zero out cells based on markers
    for (int i = 1; i < m; i++)
        for (int j = 1; j < n; j++)
            if (matrix[i][0] == 0 || matrix[0][j] == 0) matrix[i][j] = 0;

    if (firstRowZero) for (int j = 0; j < n; j++) matrix[0][j] = 0;
    if (firstColZero) for (int i = 0; i < m; i++) matrix[i][0] = 0;
}`,
    python: `# If cell is 0, set its entire row and column to 0. Do it in-place.
def set_zeroes(matrix: list) -> None:
    m, n = len(matrix), len(matrix[0])
    first_row_zero = any(matrix[0][j] == 0 for j in range(n))
    first_col_zero = any(matrix[i][0] == 0 for i in range(m))

    # Use first row and col as markers
    for i in range(1, m):
        for j in range(1, n):
            if matrix[i][j] == 0:
                matrix[i][0] = 0
                matrix[0][j] = 0

    # Zero out cells based on markers
    for i in range(1, m):
        for j in range(1, n):
            if matrix[i][0] == 0 or matrix[0][j] == 0:
                matrix[i][j] = 0

    if first_row_zero:
        for j in range(n): matrix[0][j] = 0
    if first_col_zero:
        for i in range(m): matrix[i][0] = 0`,
    java: `// If cell is 0, set its entire row and column to 0. Do it in-place.
void setZeroes(int[][] matrix) {
    int m = matrix.length, n = matrix[0].length;
    boolean firstRowZero = false, firstColZero = false;

    // Check if first row/col need to be zeroed
    for (int j = 0; j < n; j++) if (matrix[0][j] == 0) firstRowZero = true;
    for (int i = 0; i < m; i++) if (matrix[i][0] == 0) firstColZero = true;

    // Use first row and col as markers
    for (int i = 1; i < m; i++)
        for (int j = 1; j < n; j++)
            if (matrix[i][j] == 0) { matrix[i][0] = 0; matrix[0][j] = 0; }

    // Zero out cells based on markers
    for (int i = 1; i < m; i++)
        for (int j = 1; j < n; j++)
            if (matrix[i][0] == 0 || matrix[0][j] == 0) matrix[i][j] = 0;

    if (firstRowZero) for (int j = 0; j < n; j++) matrix[0][j] = 0;
    if (firstColZero) for (int i = 0; i < m; i++) matrix[i][0] = 0;
}`
  },
  {
    id: "flatten_2d", category: "Matrix", name: "Flatten 2D Matrix",
    cpp: `// Convert (row, col) to flat index, and flat index back to (row, col)
int toFlat(int row, int col, int numCols) {
    return row * numCols + col;
}

pair<int,int> toCell(int idx, int numCols) {
    return {idx / numCols, idx % numCols};
}`,
    python: `# Convert (row, col) to flat index, and flat index back to (row, col)
def to_flat(row: int, col: int, num_cols: int) -> int:
    return row * num_cols + col

def to_cell(idx: int, num_cols: int) -> tuple:
    return (idx // num_cols, idx % num_cols)`,
    java: `// Convert (row, col) to flat index, and flat index back to (row, col)
int toFlat(int row, int col, int numCols) {
    return row * numCols + col;
}

int[] toCell(int idx, int numCols) {
    return new int[]{idx / numCols, idx % numCols};
}`
  },
  {
    id: "flatten_boustrophedon", category: "Matrix", name: "Flatten Boustrophedon (Snake) Matrix",
    cpp: `// Snake and Ladders style: bottom-left origin, alternating row direction
// Board is m x n, cells numbered 1..m*n from bottom-left
pair<int,int> cellFromLabel(int label, int m, int n) {
    int idx = label - 1;          // 0-indexed
    int rowFromBottom = idx / n;  // 0 = bottom row
    int col = idx % n;
    // odd rows from bottom go right-to-left
    if (rowFromBottom % 2 == 1) col = n - 1 - col;
    int row = m - 1 - rowFromBottom; // flip to top-left origin
    return {row, col};
}`,
    python: `# Snake and Ladders style: bottom-left origin, alternating row direction
# Board is m x n, cells numbered 1..m*n from bottom-left
def cell_from_label(label: int, m: int, n: int) -> tuple:
    idx = label - 1          # 0-indexed
    row_from_bottom = idx // n
    col = idx % n
    # odd rows from bottom go right-to-left
    if row_from_bottom % 2 == 1:
        col = n - 1 - col
    row = m - 1 - row_from_bottom  # flip to top-left origin
    return (row, col)`,
    java: `// Snake and Ladders style: bottom-left origin, alternating row direction
// Board is m x n, cells numbered 1..m*n from bottom-left
int[] cellFromLabel(int label, int m, int n) {
    int idx = label - 1;          // 0-indexed
    int rowFromBottom = idx / n;  // 0 = bottom row
    int col = idx % n;
    // odd rows from bottom go right-to-left
    if (rowFromBottom % 2 == 1) col = n - 1 - col;
    int row = m - 1 - rowFromBottom; // flip to top-left origin
    return new int[]{row, col};
}`
  },
  {
    id: "string_build", category: "Strings", name: "Efficient String Building",
    cpp: `string fn(vector<char>& arr) {
    return string(arr.begin(), arr.end());
}`,
    python: `def fn(arr: list) -> str:
    return "".join(arr)`,
    java: `String fn(char[] arr) {
    return new String(arr);
}`
  },
  {
    id: "kmp", category: "Strings", name: "KMP Substring Search",
    cpp: `vector<int> buildLPS(string& pattern) {
    int n = pattern.size();
    vector<int> lps(n, 0);
    int len = 0, i = 1;
    while (i < n) {
        if (pattern[i] == pattern[len]) {
            lps[i++] = ++len;
        } else if (len > 0) {
            len = lps[len - 1];
        } else {
            lps[i++] = 0;
        }
    }
    return lps;
}

vector<int> kmpSearch(string& text, string& pattern) {
    vector<int> lps = buildLPS(pattern);
    vector<int> matches;
    int i = 0, j = 0;
    while (i < text.size()) {
        if (text[i] == pattern[j]) {
            i++; j++;
        }
        if (j == int(pattern.size())) {
            matches.push_back(i - j);
            j = lps[j - 1];
        } else if (i < text.size() && text[i] != pattern[j]) {
            if (j > 0) j = lps[j - 1];
            else i++;
        }
    }
    return matches;
}`,
    python: `def build_lps(pattern: str) -> list:
    n = len(pattern)
    lps = [0] * n
    length = 0
    i = 1
    while i < n:
        if pattern[i] == pattern[length]:
            length += 1
            lps[i] = length
            i += 1
        elif length > 0:
            length = lps[length - 1]
        else:
            lps[i] = 0
            i += 1
    return lps

def kmp_search(text: str, pattern: str) -> list:
    lps = build_lps(pattern)
    matches = []
    i = j = 0
    while i < len(text):
        if text[i] == pattern[j]:
            i += 1
            j += 1
        if j == len(pattern):
            matches.append(i - j)
            j = lps[j - 1]
        elif i < len(text) and text[i] != pattern[j]:
            if j > 0:
                j = lps[j - 1]
            else:
                i += 1
    return matches`,
    java: `int[] buildLPS(String pattern) {
    int n = pattern.length();
    int[] lps = new int[n];
    int len = 0, i = 1;
    while (i < n) {
        if (pattern.charAt(i) == pattern.charAt(len)) {
            lps[i++] = ++len;
        } else if (len > 0) {
            len = lps[len - 1];
        } else {
            lps[i++] = 0;
        }
    }
    return lps;
}

List<Integer> kmpSearch(String text, String pattern) {
    int[] lps = buildLPS(pattern);
    List<Integer> matches = new ArrayList<>();
    int i = 0, j = 0;
    while (i < text.length()) {
        if (text.charAt(i) == pattern.charAt(j)) {
            i++; j++;
        }
        if (j == pattern.length()) {
            matches.add(i - j);
            j = lps[j - 1];
        } else if (i < text.length() && text.charAt(i) != pattern.charAt(j)) {
            if (j > 0) j = lps[j - 1];
            else i++;
        }
    }
    return matches;
}`
  },
  {
    id: "sliding_window_char", category: "Strings", name: "Sliding Window: Character Frequency",
    cpp: `int fn(string s, string t) {
    unordered_map<char, int> need, window;
    for (char c : t) need[c]++;
    int left = 0, valid = 0, ans = 0;

    for (int right = 0; right < s.size(); right++) {
        char c = s[right];
        window[c]++;
        if (need.count(c) && window[c] == need[c]) valid++;

        while (valid == int(need.size())) {
            // update ans
            char d = s[left];
            left++;
            if (need.count(d) && window[d] == need[d]) valid--;
            window[d]--;
        }
    }

    return ans;
}`,
    python: `from collections import defaultdict

def fn(s: str, t: str) -> int:
    need = defaultdict(int)
    for c in t:
        need[c] += 1
    window = defaultdict(int)
    left = valid = ans = 0

    for right in range(len(s)):
        c = s[right]
        window[c] += 1
        if c in need and window[c] == need[c]:
            valid += 1

        while valid == len(need):
            # update ans
            d = s[left]
            left += 1
            if d in need and window[d] == need[d]:
                valid -= 1
            window[d] -= 1

    return ans`,
    java: `int fn(String s, String t) {
    Map<Character, Integer> need = new HashMap<>(), window = new HashMap<>();
    for (char c : t.toCharArray()) need.merge(c, 1, Integer::sum);
    int left = 0, valid = 0, ans = 0;

    for (int right = 0; right < s.length(); right++) {
        char c = s.charAt(right);
        window.merge(c, 1, Integer::sum);
        if (need.containsKey(c) && window.get(c).equals(need.get(c))) valid++;

        while (valid == need.size()) {
            // update ans
            char d = s.charAt(left);
            left++;
            if (need.containsKey(d) && window.get(d).equals(need.get(d))) valid--;
            window.merge(d, -1, Integer::sum);
        }
    }

    return ans;
}`
  },

  // ─── Linked Lists ────────────────────────────────────────────────────────────
  {
    id: "fast_slow", category: "Linked Lists", name: "Fast and Slow Pointer",
    cpp: `int fn(ListNode* head) {
    ListNode* slow = head;
    ListNode* fast = head;
    int ans = 0;

    while (fast != nullptr && fast->next != nullptr) {
        // do logic
        slow = slow->next;
        fast = fast->next->next;
    }

    return ans;
}`,
    python: `def fn(head) -> int:
    slow = head
    fast = head
    ans = 0

    while fast and fast.next:
        # do logic
        slow = slow.next
        fast = fast.next.next

    return ans`,
    java: `int fn(ListNode head) {
    ListNode slow = head;
    ListNode fast = head;
    int ans = 0;

    while (fast != null && fast.next != null) {
        // do logic
        slow = slow.next;
        fast = fast.next.next;
    }

    return ans;
}`
  },
  {
    id: "reverse_list", category: "Linked Lists", name: "Reversing a Linked List",
    cpp: `ListNode* fn(ListNode* head) {
    ListNode* curr = head;
    ListNode* prev = nullptr;
    while (curr != nullptr) {
        ListNode* nextNode = curr->next;
        curr->next = prev;
        prev = curr;
        curr = nextNode;
    }

    return prev;
}`,
    python: `def fn(head):
    curr = head
    prev = None
    while curr:
        next_node = curr.next
        curr.next = prev
        prev = curr
        curr = next_node

    return prev`,
    java: `ListNode fn(ListNode head) {
    ListNode curr = head;
    ListNode prev = null;
    while (curr != null) {
        ListNode nextNode = curr.next;
        curr.next = prev;
        prev = curr;
        curr = nextNode;
    }

    return prev;
}`
  },

  // ─── Hashing ────────────────────────────────────────────────────────────────
  {
    id: "subarray_count", category: "Hashing", name: "Number of Subarrays Matching Criteria",
    cpp: `int fn(vector<int>& arr, int k) {
    unordered_map<int, int> counts;
    counts[0] = 1;
    int ans = 0, curr = 0;

    for (int num: arr) {
        // do logic to change curr
        ans += counts[curr - k];
        counts[curr]++;
    }

    return ans;
}`,
    python: `from collections import defaultdict

def fn(arr: list, k: int) -> int:
    counts = defaultdict(int)
    counts[0] = 1
    ans = curr = 0

    for num in arr:
        # do logic to change curr
        ans += counts[curr - k]
        counts[curr] += 1

    return ans`,
    java: `int fn(int[] arr, int k) {
    Map<Integer, Integer> counts = new HashMap<>();
    counts.put(0, 1);
    int ans = 0, curr = 0;

    for (int num : arr) {
        // do logic to change curr
        ans += counts.getOrDefault(curr - k, 0);
        counts.put(curr, counts.getOrDefault(curr, 0) + 1);
    }

    return ans;
}`
  },

  // ─── Stacks ─────────────────────────────────────────────────────────────────
  {
    id: "mono_stack", category: "Stacks", name: "Monotonic Increasing Stack",
    cpp: `int fn(vector<int>& arr) {
    stack<int> stack;
    int ans = 0;

    for (int num: arr) {
        // for monotonic decreasing, just flip the > to <
        while (!stack.empty() && stack.top() > num) {
            // do logic
            stack.pop();
        }

        stack.push(num);
    }

    return ans;
}`,
    python: `def fn(arr: list) -> int:
    stack = []
    ans = 0

    for num in arr:
        # for monotonic decreasing, just flip the > to <
        while stack and stack[-1] > num:
            # do logic
            stack.pop()

        stack.append(num)

    return ans`,
    java: `int fn(int[] arr) {
    Deque<Integer> stack = new ArrayDeque<>();
    int ans = 0;

    for (int num : arr) {
        // for monotonic decreasing, just flip the > to <
        while (!stack.isEmpty() && stack.peek() > num) {
            // do logic
            stack.pop();
        }

        stack.push(num);
    }

    return ans;
}`
  },

  // ─── Trees ──────────────────────────────────────────────────────────────────
  {
    id: "tree_dfs_rec", category: "Trees", name: "Binary Tree: DFS (Recursive)",
    cpp: `int dfs(TreeNode* root) {
    if (root == nullptr) {
        return 0;
    }

    int ans = 0;
    // do logic
    dfs(root->left);
    dfs(root->right);
    return ans;
}`,
    python: `def dfs(root) -> int:
    if not root:
        return 0

    ans = 0
    # do logic
    dfs(root.left)
    dfs(root.right)
    return ans`,
    java: `int dfs(TreeNode root) {
    if (root == null) {
        return 0;
    }

    int ans = 0;
    // do logic
    dfs(root.left);
    dfs(root.right);
    return ans;
}`
  },
  {
    id: "tree_dfs_iter", category: "Trees", name: "Binary Tree: DFS (Iterative)",
    cpp: `int dfs(TreeNode* root) {
    stack<TreeNode*> stack;
    stack.push(root);
    int ans = 0;

    while (!stack.empty()) {
        TreeNode* node = stack.top();
        stack.pop();
        // do logic
        if (node->left != nullptr) {
            stack.push(node->left);
        }
        if (node->right != nullptr) {
            stack.push(node->right);
        }
    }

    return ans;
}`,
    python: `def dfs(root) -> int:
    stack = [root]
    ans = 0

    while stack:
        node = stack.pop()
        # do logic
        if node.left:
            stack.append(node.left)
        if node.right:
            stack.append(node.right)

    return ans`,
    java: `int dfs(TreeNode root) {
    Deque<TreeNode> stack = new ArrayDeque<>();
    stack.push(root);
    int ans = 0;

    while (!stack.isEmpty()) {
        TreeNode node = stack.pop();
        // do logic
        if (node.left != null) {
            stack.push(node.left);
        }
        if (node.right != null) {
            stack.push(node.right);
        }
    }

    return ans;
}`
  },
  {
    id: "tree_bfs", category: "Trees", name: "Binary Tree: BFS",
    cpp: `int fn(TreeNode* root) {
    queue<TreeNode*> queue;
    queue.push(root);
    int ans = 0;

    while (!queue.empty()) {
        int currentLength = queue.size();
        // do logic for current level

        for (int i = 0; i < currentLength; i++) {
            TreeNode* node = queue.front();
            queue.pop();
            // do logic
            if (node->left != nullptr) {
                queue.push(node->left);
            }
            if (node->right != nullptr) {
                queue.push(node->right);
            }
        }
    }

    return ans;
}`,
    python: `from collections import deque

def fn(root) -> int:
    queue = deque([root])
    ans = 0

    while queue:
        current_length = len(queue)
        # do logic for current level

        for _ in range(current_length):
            node = queue.popleft()
            # do logic
            if node.left:
                queue.append(node.left)
            if node.right:
                queue.append(node.right)

    return ans`,
    java: `int fn(TreeNode root) {
    Queue<TreeNode> queue = new LinkedList<>();
    queue.add(root);
    int ans = 0;

    while (!queue.isEmpty()) {
        int currentLength = queue.size();
        // do logic for current level

        for (int i = 0; i < currentLength; i++) {
            TreeNode node = queue.poll();
            // do logic
            if (node.left != null) {
                queue.add(node.left);
            }
            if (node.right != null) {
                queue.add(node.right);
            }
        }
    }

    return ans;
}`
  },

  // ─── Tree Traversals ────────────────────────────────────────────────────────
  {
    id: "traversal_inorder_rec", category: "Tree Traversals", name: "Inorder (Recursive)",
    cpp: `void inorder(TreeNode* root, vector<int>& result) {
    if (root == nullptr) return;
    inorder(root->left, result);
    result.push_back(root->val);
    inorder(root->right, result);
}

vector<int> fn(TreeNode* root) {
    vector<int> result;
    inorder(root, result);
    return result;
}`,
    python: `def inorder(root, result: list) -> None:
    if not root:
        return
    inorder(root.left, result)
    result.append(root.val)
    inorder(root.right, result)

def fn(root) -> list:
    result = []
    inorder(root, result)
    return result`,
    java: `void inorder(TreeNode root, List<Integer> result) {
    if (root == null) return;
    inorder(root.left, result);
    result.add(root.val);
    inorder(root.right, result);
}

List<Integer> fn(TreeNode root) {
    List<Integer> result = new ArrayList<>();
    inorder(root, result);
    return result;
}`
  },
  {
    id: "traversal_inorder_iter", category: "Tree Traversals", name: "Inorder (Iterative)",
    cpp: `vector<int> fn(TreeNode* root) {
    vector<int> result;
    stack<TreeNode*> stack;
    TreeNode* curr = root;

    while (curr != nullptr || !stack.empty()) {
        while (curr != nullptr) {
            stack.push(curr);
            curr = curr->left;
        }
        curr = stack.top();
        stack.pop();
        result.push_back(curr->val);
        curr = curr->right;
    }

    return result;
}`,
    python: `def fn(root) -> list:
    result = []
    stack = []
    curr = root

    while curr or stack:
        while curr:
            stack.append(curr)
            curr = curr.left
        curr = stack.pop()
        result.append(curr.val)
        curr = curr.right

    return result`,
    java: `List<Integer> fn(TreeNode root) {
    List<Integer> result = new ArrayList<>();
    Deque<TreeNode> stack = new ArrayDeque<>();
    TreeNode curr = root;

    while (curr != null || !stack.isEmpty()) {
        while (curr != null) {
            stack.push(curr);
            curr = curr.left;
        }
        curr = stack.pop();
        result.add(curr.val);
        curr = curr.right;
    }

    return result;
}`
  },
  {
    id: "traversal_preorder_rec", category: "Tree Traversals", name: "Preorder (Recursive)",
    cpp: `void preorder(TreeNode* root, vector<int>& result) {
    if (root == nullptr) return;
    result.push_back(root->val);
    preorder(root->left, result);
    preorder(root->right, result);
}

vector<int> fn(TreeNode* root) {
    vector<int> result;
    preorder(root, result);
    return result;
}`,
    python: `def preorder(root, result: list) -> None:
    if not root:
        return
    result.append(root.val)
    preorder(root.left, result)
    preorder(root.right, result)

def fn(root) -> list:
    result = []
    preorder(root, result)
    return result`,
    java: `void preorder(TreeNode root, List<Integer> result) {
    if (root == null) return;
    result.add(root.val);
    preorder(root.left, result);
    preorder(root.right, result);
}

List<Integer> fn(TreeNode root) {
    List<Integer> result = new ArrayList<>();
    preorder(root, result);
    return result;
}`
  },
  {
    id: "traversal_preorder_iter", category: "Tree Traversals", name: "Preorder (Iterative)",
    cpp: `vector<int> fn(TreeNode* root) {
    vector<int> result;
    if (root == nullptr) return result;
    stack<TreeNode*> stack;
    stack.push(root);

    while (!stack.empty()) {
        TreeNode* node = stack.top();
        stack.pop();
        result.push_back(node->val);
        if (node->right != nullptr) stack.push(node->right);
        if (node->left != nullptr) stack.push(node->left);
    }

    return result;
}`,
    python: `def fn(root) -> list:
    result = []
    if not root:
        return result
    stack = [root]

    while stack:
        node = stack.pop()
        result.append(node.val)
        if node.right:
            stack.append(node.right)
        if node.left:
            stack.append(node.left)

    return result`,
    java: `List<Integer> fn(TreeNode root) {
    List<Integer> result = new ArrayList<>();
    if (root == null) return result;
    Deque<TreeNode> stack = new ArrayDeque<>();
    stack.push(root);

    while (!stack.isEmpty()) {
        TreeNode node = stack.pop();
        result.add(node.val);
        if (node.right != null) stack.push(node.right);
        if (node.left != null) stack.push(node.left);
    }

    return result;
}`
  },
  {
    id: "traversal_postorder_rec", category: "Tree Traversals", name: "Postorder (Recursive)",
    cpp: `void postorder(TreeNode* root, vector<int>& result) {
    if (root == nullptr) return;
    postorder(root->left, result);
    postorder(root->right, result);
    result.push_back(root->val);
}

vector<int> fn(TreeNode* root) {
    vector<int> result;
    postorder(root, result);
    return result;
}`,
    python: `def postorder(root, result: list) -> None:
    if not root:
        return
    postorder(root.left, result)
    postorder(root.right, result)
    result.append(root.val)

def fn(root) -> list:
    result = []
    postorder(root, result)
    return result`,
    java: `void postorder(TreeNode root, List<Integer> result) {
    if (root == null) return;
    postorder(root.left, result);
    postorder(root.right, result);
    result.add(root.val);
}

List<Integer> fn(TreeNode root) {
    List<Integer> result = new ArrayList<>();
    postorder(root, result);
    return result;
}`
  },
  {
    id: "traversal_postorder_iter", category: "Tree Traversals", name: "Postorder (Iterative)",
    cpp: `vector<int> fn(TreeNode* root) {
    vector<int> result;
    if (root == nullptr) return result;
    stack<TreeNode*> stack;
    stack.push(root);

    while (!stack.empty()) {
        TreeNode* node = stack.top();
        stack.pop();
        result.push_back(node->val);
        if (node->left != nullptr) stack.push(node->left);
        if (node->right != nullptr) stack.push(node->right);
    }

    reverse(result.begin(), result.end());
    return result;
}`,
    python: `def fn(root) -> list:
    result = []
    if not root:
        return result
    stack = [root]

    while stack:
        node = stack.pop()
        result.append(node.val)
        if node.left:
            stack.append(node.left)
        if node.right:
            stack.append(node.right)

    result.reverse()
    return result`,
    java: `List<Integer> fn(TreeNode root) {
    List<Integer> result = new ArrayList<>();
    if (root == null) return result;
    Deque<TreeNode> stack = new ArrayDeque<>();
    stack.push(root);

    while (!stack.isEmpty()) {
        TreeNode node = stack.pop();
        result.add(node.val);
        if (node.left != null) stack.push(node.left);
        if (node.right != null) stack.push(node.right);
    }

    Collections.reverse(result);
    return result;
}`
  },
  {
    id: "traversal_level_order", category: "Tree Traversals", name: "Level Order (BFS)",
    cpp: `vector<vector<int>> fn(TreeNode* root) {
    vector<vector<int>> result;
    if (root == nullptr) return result;
    queue<TreeNode*> queue;
    queue.push(root);

    while (!queue.empty()) {
        int currentLength = queue.size();
        vector<int> level;

        for (int i = 0; i < currentLength; i++) {
            TreeNode* node = queue.front();
            queue.pop();
            level.push_back(node->val);
            if (node->left != nullptr) queue.push(node->left);
            if (node->right != nullptr) queue.push(node->right);
        }

        result.push_back(level);
    }

    return result;
}`,
    python: `from collections import deque

def fn(root) -> list:
    result = []
    if not root:
        return result
    queue = deque([root])

    while queue:
        current_length = len(queue)
        level = []

        for _ in range(current_length):
            node = queue.popleft()
            level.append(node.val)
            if node.left:
                queue.append(node.left)
            if node.right:
                queue.append(node.right)

        result.append(level)

    return result`,
    java: `List<List<Integer>> fn(TreeNode root) {
    List<List<Integer>> result = new ArrayList<>();
    if (root == null) return result;
    Queue<TreeNode> queue = new LinkedList<>();
    queue.add(root);

    while (!queue.isEmpty()) {
        int currentLength = queue.size();
        List<Integer> level = new ArrayList<>();

        for (int i = 0; i < currentLength; i++) {
            TreeNode node = queue.poll();
            level.add(node.val);
            if (node.left != null) queue.add(node.left);
            if (node.right != null) queue.add(node.right);
        }

        result.add(level);
    }

    return result;
}`
  },
  {
    id: "traversal_zigzag", category: "Tree Traversals", name: "Zigzag Level Order",
    cpp: `vector<vector<int>> fn(TreeNode* root) {
    vector<vector<int>> result;
    if (root == nullptr) return result;
    queue<TreeNode*> queue;
    queue.push(root);
    bool leftToRight = true;

    while (!queue.empty()) {
        int currentLength = queue.size();
        vector<int> level(currentLength);

        for (int i = 0; i < currentLength; i++) {
            TreeNode* node = queue.front();
            queue.pop();
            int idx = leftToRight ? i : currentLength - 1 - i;
            level[idx] = node->val;
            if (node->left != nullptr) queue.push(node->left);
            if (node->right != nullptr) queue.push(node->right);
        }

        result.push_back(level);
        leftToRight = !leftToRight;
    }

    return result;
}`,
    python: `from collections import deque

def fn(root) -> list:
    result = []
    if not root:
        return result
    queue = deque([root])
    left_to_right = True

    while queue:
        current_length = len(queue)
        level = [0] * current_length

        for i in range(current_length):
            node = queue.popleft()
            idx = i if left_to_right else current_length - 1 - i
            level[idx] = node.val
            if node.left:
                queue.append(node.left)
            if node.right:
                queue.append(node.right)

        result.append(level)
        left_to_right = not left_to_right

    return result`,
    java: `List<List<Integer>> fn(TreeNode root) {
    List<List<Integer>> result = new ArrayList<>();
    if (root == null) return result;
    Queue<TreeNode> queue = new LinkedList<>();
    queue.add(root);
    boolean leftToRight = true;

    while (!queue.isEmpty()) {
        int currentLength = queue.size();
        Integer[] level = new Integer[currentLength];

        for (int i = 0; i < currentLength; i++) {
            TreeNode node = queue.poll();
            int idx = leftToRight ? i : currentLength - 1 - i;
            level[idx] = node.val;
            if (node.left != null) queue.add(node.left);
            if (node.right != null) queue.add(node.right);
        }

        result.add(Arrays.asList(level));
        leftToRight = !leftToRight;
    }

    return result;
}`
  },
  {
    id: "traversal_right_side", category: "Tree Traversals", name: "Right Side View",
    cpp: `vector<int> fn(TreeNode* root) {
    vector<int> result;
    if (root == nullptr) return result;
    queue<TreeNode*> queue;
    queue.push(root);

    while (!queue.empty()) {
        int currentLength = queue.size();

        for (int i = 0; i < currentLength; i++) {
            TreeNode* node = queue.front();
            queue.pop();
            if (i == currentLength - 1) {
                result.push_back(node->val);
            }
            if (node->left != nullptr) queue.push(node->left);
            if (node->right != nullptr) queue.push(node->right);
        }
    }

    return result;
}`,
    python: `from collections import deque

def fn(root) -> list:
    result = []
    if not root:
        return result
    queue = deque([root])

    while queue:
        current_length = len(queue)

        for i in range(current_length):
            node = queue.popleft()
            if i == current_length - 1:
                result.append(node.val)
            if node.left:
                queue.append(node.left)
            if node.right:
                queue.append(node.right)

    return result`,
    java: `List<Integer> fn(TreeNode root) {
    List<Integer> result = new ArrayList<>();
    if (root == null) return result;
    Queue<TreeNode> queue = new LinkedList<>();
    queue.add(root);

    while (!queue.isEmpty()) {
        int currentLength = queue.size();

        for (int i = 0; i < currentLength; i++) {
            TreeNode node = queue.poll();
            if (i == currentLength - 1) {
                result.add(node.val);
            }
            if (node.left != null) queue.add(node.left);
            if (node.right != null) queue.add(node.right);
        }
    }

    return result;
}`
  },
  {
    id: "traversal_vertical_order", category: "Tree Traversals", name: "Vertical Order Traversal",
    cpp: `vector<vector<int>> fn(TreeNode* root) {
    if (root == nullptr) return {};
    map<int, vector<int>> colMap;
    queue<pair<TreeNode*, int>> queue;
    queue.push({root, 0});

    while (!queue.empty()) {
        auto [node, col] = queue.front();
        queue.pop();
        colMap[col].push_back(node->val);
        if (node->left != nullptr) queue.push({node->left, col - 1});
        if (node->right != nullptr) queue.push({node->right, col + 1});
    }

    vector<vector<int>> result;
    for (auto& [col, vals] : colMap) {
        result.push_back(vals);
    }

    return result;
}`,
    python: `from collections import deque, defaultdict

def fn(root) -> list:
    if not root:
        return []
    col_map = defaultdict(list)
    queue = deque([(root, 0)])

    while queue:
        node, col = queue.popleft()
        col_map[col].append(node.val)
        if node.left:
            queue.append((node.left, col - 1))
        if node.right:
            queue.append((node.right, col + 1))

    return [col_map[col] for col in sorted(col_map)]`,
    java: `List<List<Integer>> fn(TreeNode root) {
    if (root == null) return new ArrayList<>();
    TreeMap<Integer, List<Integer>> colMap = new TreeMap<>();
    Queue<int[]> coords = new LinkedList<>();  // {col}
    Queue<TreeNode> nodes = new LinkedList<>();
    nodes.add(root);
    coords.add(new int[]{0});

    while (!nodes.isEmpty()) {
        TreeNode node = nodes.poll();
        int col = coords.poll()[0];
        colMap.computeIfAbsent(col, k -> new ArrayList<>()).add(node.val);
        if (node.left != null) { nodes.add(node.left); coords.add(new int[]{col - 1}); }
        if (node.right != null) { nodes.add(node.right); coords.add(new int[]{col + 1}); }
    }

    return new ArrayList<>(colMap.values());
}`
  },
  {
    id: "traversal_boundary", category: "Tree Traversals", name: "Boundary Traversal",
    cpp: `void addLeftBoundary(TreeNode* root, vector<int>& result) {
    TreeNode* curr = root->left;
    while (curr != nullptr) {
        if (curr->left != nullptr || curr->right != nullptr) {
            result.push_back(curr->val);
        }
        curr = curr->left ? curr->left : curr->right;
    }
}

void addLeaves(TreeNode* root, vector<int>& result) {
    if (root == nullptr) return;
    if (root->left == nullptr && root->right == nullptr) {
        result.push_back(root->val);
        return;
    }
    addLeaves(root->left, result);
    addLeaves(root->right, result);
}

void addRightBoundary(TreeNode* root, vector<int>& result) {
    TreeNode* curr = root->right;
    vector<int> tmp;
    while (curr != nullptr) {
        if (curr->left != nullptr || curr->right != nullptr) {
            tmp.push_back(curr->val);
        }
        curr = curr->right ? curr->right : curr->left;
    }
    reverse(tmp.begin(), tmp.end());
    for (int v : tmp) result.push_back(v);
}

vector<int> fn(TreeNode* root) {
    vector<int> result;
    if (root == nullptr) return result;
    result.push_back(root->val);
    addLeftBoundary(root, result);
    addLeaves(root, result);
    addRightBoundary(root, result);
    return result;
}`,
    python: `def add_left_boundary(root, result: list) -> None:
    curr = root.left
    while curr:
        if curr.left or curr.right:
            result.append(curr.val)
        curr = curr.left if curr.left else curr.right

def add_leaves(root, result: list) -> None:
    if not root:
        return
    if not root.left and not root.right:
        result.append(root.val)
        return
    add_leaves(root.left, result)
    add_leaves(root.right, result)

def add_right_boundary(root, result: list) -> None:
    curr = root.right
    tmp = []
    while curr:
        if curr.left or curr.right:
            tmp.append(curr.val)
        curr = curr.right if curr.right else curr.left
    result.extend(reversed(tmp))

def fn(root) -> list:
    result = []
    if not root:
        return result
    result.append(root.val)
    add_left_boundary(root, result)
    add_leaves(root, result)
    add_right_boundary(root, result)
    return result`,
    java: `void addLeftBoundary(TreeNode root, List<Integer> result) {
    TreeNode curr = root.left;
    while (curr != null) {
        if (curr.left != null || curr.right != null) {
            result.add(curr.val);
        }
        curr = curr.left != null ? curr.left : curr.right;
    }
}

void addLeaves(TreeNode root, List<Integer> result) {
    if (root == null) return;
    if (root.left == null && root.right == null) {
        result.add(root.val);
        return;
    }
    addLeaves(root.left, result);
    addLeaves(root.right, result);
}

void addRightBoundary(TreeNode root, List<Integer> result) {
    TreeNode curr = root.right;
    List<Integer> tmp = new ArrayList<>();
    while (curr != null) {
        if (curr.left != null || curr.right != null) {
            tmp.add(curr.val);
        }
        curr = curr.right != null ? curr.right : curr.left;
    }
    Collections.reverse(tmp);
    result.addAll(tmp);
}

List<Integer> fn(TreeNode root) {
    List<Integer> result = new ArrayList<>();
    if (root == null) return result;
    result.add(root.val);
    addLeftBoundary(root, result);
    addLeaves(root, result);
    addRightBoundary(root, result);
    return result;
}`
  },

  // ─── Graphs ─────────────────────────────────────────────────────────────────
  {
    id: "graph_dfs_rec", category: "Graphs", name: "Graph: DFS (Recursive)",
    cpp: `unordered_set<int> seen;

int fn(vector<vector<int>>& graph) {
    seen.insert(START_NODE);
    return dfs(START_NODE, graph);
}

int dfs(int node, vector<vector<int>>& graph) {
    int ans = 0;
    // do some logic
    for (int neighbor: graph[node]) {
        if (!seen.contains(neighbor)) {
            seen.insert(neighbor);
            ans += dfs(neighbor, graph);
        }
    }

    return ans;
}`,
    python: `def fn(graph: list) -> int:
    seen = {START_NODE}
    return dfs(START_NODE, graph, seen)

def dfs(node: int, graph: list, seen: set) -> int:
    ans = 0
    # do some logic
    for neighbor in graph[node]:
        if neighbor not in seen:
            seen.add(neighbor)
            ans += dfs(neighbor, graph, seen)

    return ans`,
    java: `Set<Integer> seen = new HashSet<>();

int fn(List<List<Integer>> graph) {
    seen.add(START_NODE);
    return dfs(START_NODE, graph);
}

int dfs(int node, List<List<Integer>> graph) {
    int ans = 0;
    // do some logic
    for (int neighbor : graph.get(node)) {
        if (!seen.contains(neighbor)) {
            seen.add(neighbor);
            ans += dfs(neighbor, graph);
        }
    }

    return ans;
}`
  },
  {
    id: "graph_dfs_iter", category: "Graphs", name: "Graph: DFS (Iterative)",
    cpp: `int fn(vector<vector<int>>& graph) {
    stack<int> stack;
    unordered_set<int> seen;
    stack.push(START_NODE);
    seen.insert(START_NODE);
    int ans = 0;

    while (!stack.empty()) {
        int node = stack.top();
        stack.pop();
        // do some logic
        for (int neighbor: graph[node]) {
            if (!seen.contains(neighbor)) {
                seen.insert(neighbor);
                stack.push(neighbor);
            }
        }
    }

    return ans;
}`,
    python: `def fn(graph: list) -> int:
    stack = [START_NODE]
    seen = {START_NODE}
    ans = 0

    while stack:
        node = stack.pop()
        # do some logic
        for neighbor in graph[node]:
            if neighbor not in seen:
                seen.add(neighbor)
                stack.append(neighbor)

    return ans`,
    java: `int fn(List<List<Integer>> graph) {
    Deque<Integer> stack = new ArrayDeque<>();
    Set<Integer> seen = new HashSet<>();
    stack.push(START_NODE);
    seen.add(START_NODE);
    int ans = 0;

    while (!stack.isEmpty()) {
        int node = stack.pop();
        // do some logic
        for (int neighbor : graph.get(node)) {
            if (!seen.contains(neighbor)) {
                seen.add(neighbor);
                stack.push(neighbor);
            }
        }
    }

    return ans;
}`
  },
  {
    id: "graph_bfs", category: "Graphs", name: "Graph: BFS",
    cpp: `int fn(vector<vector<int>>& graph) {
    queue<int> queue;
    unordered_set<int> seen;
    queue.push(START_NODE);
    seen.insert(START_NODE);
    int ans = 0;

    while (!queue.empty()) {
        int node = queue.front();
        queue.pop();
        // do some logic
        for (int neighbor: graph[node]) {
            if (!seen.contains(neighbor)) {
                seen.insert(neighbor);
                queue.push(neighbor);
            }
        }
    }

    return ans;
}`,
    python: `from collections import deque

def fn(graph: list) -> int:
    queue = deque([START_NODE])
    seen = {START_NODE}
    ans = 0

    while queue:
        node = queue.popleft()
        # do some logic
        for neighbor in graph[node]:
            if neighbor not in seen:
                seen.add(neighbor)
                queue.append(neighbor)

    return ans`,
    java: `int fn(List<List<Integer>> graph) {
    Queue<Integer> queue = new LinkedList<>();
    Set<Integer> seen = new HashSet<>();
    queue.add(START_NODE);
    seen.add(START_NODE);
    int ans = 0;

    while (!queue.isEmpty()) {
        int node = queue.poll();
        // do some logic
        for (int neighbor : graph.get(node)) {
            if (!seen.contains(neighbor)) {
                seen.add(neighbor);
                queue.add(neighbor);
            }
        }
    }

    return ans;
}`
  },
  {
    id: "dijkstra", category: "Graphs", name: "Dijkstra's Algorithm",
    cpp: `vector<int> distances(n, INT_MAX);
distances[source] = 0;

priority_queue<pair<int,int>, vector<pair<int,int>>, greater<pair<int,int>>> heap;
heap.push({0, source});

while (!heap.empty()) {
    int currDist = heap.top().first;
    int node = heap.top().second;
    heap.pop();

    if (currDist > distances[node]) {
        continue;
    }

    for (pair<int,int> edge: graph[node]) {
        int nei = edge.first;
        int weight = edge.second;
        int dist = currDist + weight;

        if (dist < distances[nei]) {
            distances[nei] = dist;
            heap.push({dist, nei});
        }
    }
}`,
    python: `import heapq

def fn(graph: list, source: int, n: int) -> list:
    distances = [float('inf')] * n
    distances[source] = 0
    heap = [(0, source)]

    while heap:
        curr_dist, node = heapq.heappop(heap)

        if curr_dist > distances[node]:
            continue

        for nei, weight in graph[node]:
            dist = curr_dist + weight

            if dist < distances[nei]:
                distances[nei] = dist
                heapq.heappush(heap, (dist, nei))

    return distances`,
    java: `int[] distances = new int[n];
Arrays.fill(distances, Integer.MAX_VALUE);
distances[source] = 0;

PriorityQueue<int[]> heap = new PriorityQueue<>((a, b) -> a[0] - b[0]);
heap.offer(new int[]{0, source});

while (!heap.isEmpty()) {
    int[] top = heap.poll();
    int currDist = top[0];
    int node = top[1];

    if (currDist > distances[node]) {
        continue;
    }

    for (int[] edge : graph.get(node)) {
        int nei = edge[0];
        int weight = edge[1];
        int dist = currDist + weight;

        if (dist < distances[nei]) {
            distances[nei] = dist;
            heap.offer(new int[]{dist, nei});
        }
    }
}`
  },
  {
    id: "topo_sort_kahn", category: "Graphs", name: "Topological Sort: Kahn's (BFS)",
    cpp: `vector<int> fn(int n, vector<vector<int>>& edges) {
    vector<vector<int>> graph(n);
    vector<int> indegree(n, 0);

    for (auto& edge : edges) {
        graph[edge[0]].push_back(edge[1]);
        indegree[edge[1]]++;
    }

    queue<int> queue;
    for (int i = 0; i < n; i++) {
        if (indegree[i] == 0) queue.push(i);
    }

    vector<int> order;
    while (!queue.empty()) {
        int node = queue.front();
        queue.pop();
        order.push_back(node);
        for (int neighbor : graph[node]) {
            indegree[neighbor]--;
            if (indegree[neighbor] == 0) queue.push(neighbor);
        }
    }

    // if order.size() != n, there is a cycle
    return order.size() == n ? order : vector<int>{};
}`,
    python: `from collections import deque

def fn(n: int, edges: list) -> list:
    graph = [[] for _ in range(n)]
    indegree = [0] * n

    for u, v in edges:
        graph[u].append(v)
        indegree[v] += 1

    queue = deque()
    for i in range(n):
        if indegree[i] == 0:
            queue.append(i)

    order = []
    while queue:
        node = queue.popleft()
        order.append(node)
        for neighbor in graph[node]:
            indegree[neighbor] -= 1
            if indegree[neighbor] == 0:
                queue.append(neighbor)

    # if len(order) != n, there is a cycle
    return order if len(order) == n else []`,
    java: `List<Integer> fn(int n, int[][] edges) {
    List<List<Integer>> graph = new ArrayList<>();
    int[] indegree = new int[n];

    for (int i = 0; i < n; i++) graph.add(new ArrayList<>());
    for (int[] edge : edges) {
        graph.get(edge[0]).add(edge[1]);
        indegree[edge[1]]++;
    }

    Queue<Integer> queue = new LinkedList<>();
    for (int i = 0; i < n; i++) {
        if (indegree[i] == 0) queue.add(i);
    }

    List<Integer> order = new ArrayList<>();
    while (!queue.isEmpty()) {
        int node = queue.poll();
        order.add(node);
        for (int neighbor : graph.get(node)) {
            indegree[neighbor]--;
            if (indegree[neighbor] == 0) queue.add(neighbor);
        }
    }

    // if order.size() != n, there is a cycle
    return order.size() == n ? order : new ArrayList<>();
}`
  },
  {
    id: "topo_sort_dfs", category: "Graphs", name: "Topological Sort: DFS",
    cpp: `unordered_set<int> seen;
stack<int> result;

void dfs(int node, vector<vector<int>>& graph) {
    for (int neighbor : graph[node]) {
        if (!seen.contains(neighbor)) {
            seen.insert(neighbor);
            dfs(neighbor, graph);
        }
    }
    result.push(node);
}

vector<int> fn(int n, vector<vector<int>>& graph) {
    for (int i = 0; i < n; i++) {
        if (!seen.contains(i)) {
            seen.insert(i);
            dfs(i, graph);
        }
    }

    vector<int> order;
    while (!result.empty()) {
        order.push_back(result.top());
        result.pop();
    }
    return order;
}`,
    python: `def fn(n: int, graph: list) -> list:
    seen = set()
    result = []

    def dfs(node: int) -> None:
        for neighbor in graph[node]:
            if neighbor not in seen:
                seen.add(neighbor)
                dfs(neighbor)
        result.append(node)

    for i in range(n):
        if i not in seen:
            seen.add(i)
            dfs(i)

    return result[::-1]`,
    java: `Set<Integer> seen = new HashSet<>();
Deque<Integer> result = new ArrayDeque<>();

void dfs(int node, List<List<Integer>> graph) {
    for (int neighbor : graph.get(node)) {
        if (!seen.contains(neighbor)) {
            seen.add(neighbor);
            dfs(neighbor, graph);
        }
    }
    result.push(node);
}

List<Integer> fn(int n, List<List<Integer>> graph) {
    for (int i = 0; i < n; i++) {
        if (!seen.contains(i)) {
            seen.add(i);
            dfs(i, graph);
        }
    }

    List<Integer> order = new ArrayList<>();
    while (!result.isEmpty()) {
        order.add(result.pop());
    }
    return order;
}`
  },

  // ─── Union Find ──────────────────────────────────────────────────────────────
  {
    id: "union_find", category: "Union Find", name: "Union Find (Path Compression + Union by Rank)",
    cpp: `struct UnionFind {
    vector<int> parent, rank;

    UnionFind(int n) : parent(n), rank(n, 0) {
        iota(parent.begin(), parent.end(), 0);
    }

    int find(int x) {
        if (parent[x] != x) {
            parent[x] = find(parent[x]); // path compression
        }
        return parent[x];
    }

    bool unite(int x, int y) {
        int px = find(x), py = find(y);
        if (px == py) return false;
        if (rank[px] < rank[py]) swap(px, py);
        parent[py] = px;
        if (rank[px] == rank[py]) rank[px]++;
        return true;
    }

    bool connected(int x, int y) {
        return find(x) == find(y);
    }
};`,
    python: `class UnionFind:
    def __init__(self, n: int):
        self.parent = list(range(n))
        self.rank = [0] * n

    def find(self, x: int) -> int:
        if self.parent[x] != x:
            self.parent[x] = self.find(self.parent[x])  # path compression
        return self.parent[x]

    def unite(self, x: int, y: int) -> bool:
        px, py = self.find(x), self.find(y)
        if px == py:
            return False
        if self.rank[px] < self.rank[py]:
            px, py = py, px
        self.parent[py] = px
        if self.rank[px] == self.rank[py]:
            self.rank[px] += 1
        return True

    def connected(self, x: int, y: int) -> bool:
        return self.find(x) == self.find(y)`,
    java: `class UnionFind {
    int[] parent, rank;

    UnionFind(int n) {
        parent = new int[n];
        rank = new int[n];
        for (int i = 0; i < n; i++) parent[i] = i;
    }

    int find(int x) {
        if (parent[x] != x) {
            parent[x] = find(parent[x]); // path compression
        }
        return parent[x];
    }

    boolean unite(int x, int y) {
        int px = find(x), py = find(y);
        if (px == py) return false;
        if (rank[px] < rank[py]) { int t = px; px = py; py = t; }
        parent[py] = px;
        if (rank[px] == rank[py]) rank[px]++;
        return true;
    }

    boolean connected(int x, int y) {
        return find(x) == find(y);
    }
}`
  },

  // ─── Heaps ──────────────────────────────────────────────────────────────────
  {
    id: "heap_topk", category: "Heaps", name: "Find Top K Elements",
    cpp: `vector<int> fn(vector<int>& arr, int k) {
    priority_queue<int, vector<int>, greater<int>> heap;
    for (int num: arr) {
        heap.push(num);
        if (heap.size() > k) {
            heap.pop();
        }
    }

    vector<int> ans;
    while (heap.size() > 0) {
        ans.push_back(heap.top());
        heap.pop();
    }

    return ans;
}`,
    python: `import heapq

def fn(arr: list, k: int) -> list:
    heap = []
    for num in arr:
        heapq.heappush(heap, num)
        if len(heap) > k:
            heapq.heappop(heap)

    return list(heap)`,
    java: `List<Integer> fn(int[] arr, int k) {
    PriorityQueue<Integer> heap = new PriorityQueue<>();
    for (int num : arr) {
        heap.offer(num);
        if (heap.size() > k) {
            heap.poll();
        }
    }

    List<Integer> ans = new ArrayList<>(heap);
    return ans;
}`
  },
  {
    id: "two_heaps", category: "Heaps", name: "Two Heaps: Median Finder",
    cpp: `class MedianFinder {
    priority_queue<int> maxHeap;                            // lower half
    priority_queue<int, vector<int>, greater<int>> minHeap; // upper half

public:
    void addNum(int num) {
        maxHeap.push(num);
        minHeap.push(maxHeap.top());
        maxHeap.pop();

        if (minHeap.size() > maxHeap.size()) {
            maxHeap.push(minHeap.top());
            minHeap.pop();
        }
    }

    double findMedian() {
        if (maxHeap.size() > minHeap.size()) {
            return maxHeap.top();
        }
        return (maxHeap.top() + minHeap.top()) / 2.0;
    }
};`,
    python: `import heapq

class MedianFinder:
    def __init__(self):
        self.max_heap = []  # lower half (negate values for max heap)
        self.min_heap = []  # upper half

    def add_num(self, num: int) -> None:
        heapq.heappush(self.max_heap, -num)
        heapq.heappush(self.min_heap, -heapq.heappop(self.max_heap))

        if len(self.min_heap) > len(self.max_heap):
            heapq.heappush(self.max_heap, -heapq.heappop(self.min_heap))

    def find_median(self) -> float:
        if len(self.max_heap) > len(self.min_heap):
            return -self.max_heap[0]
        return (-self.max_heap[0] + self.min_heap[0]) / 2.0`,
    java: `class MedianFinder {
    PriorityQueue<Integer> maxHeap = new PriorityQueue<>(Collections.reverseOrder()); // lower half
    PriorityQueue<Integer> minHeap = new PriorityQueue<>(); // upper half

    void addNum(int num) {
        maxHeap.offer(num);
        minHeap.offer(maxHeap.poll());

        if (minHeap.size() > maxHeap.size()) {
            maxHeap.offer(minHeap.poll());
        }
    }

    double findMedian() {
        if (maxHeap.size() > minHeap.size()) {
            return maxHeap.peek();
        }
        return (maxHeap.peek() + minHeap.peek()) / 2.0;
    }
}`
  },

  // ─── Grid ────────────────────────────────────────────────────────────────────
  {
    id: "grid_dfs", category: "Grid", name: "Grid: DFS",
    cpp: `int m, n;
vector<vector<bool>> seen;
vector<pair<int,int>> directions = {{0,1},{0,-1},{1,0},{-1,0}};

void dfs(int row, int col, vector<vector<int>>& grid) {
    // do logic
    for (auto [dr, dc] : directions) {
        int nr = row + dr, nc = col + dc;
        if (nr >= 0 && nr < m && nc >= 0 && nc < n && !seen[nr][nc]) {
            seen[nr][nc] = true;
            dfs(nr, nc, grid);
        }
    }
}

int fn(vector<vector<int>>& grid) {
    m = grid.size();
    n = grid[0].size();
    seen.assign(m, vector<bool>(n, false));
    int ans = 0;

    for (int i = 0; i < m; i++) {
        for (int j = 0; j < n; j++) {
            if (!seen[i][j]) {
                seen[i][j] = true;
                dfs(i, j, grid);
                // update ans
            }
        }
    }

    return ans;
}`,
    python: `def fn(grid: list) -> int:
    m, n = len(grid), len(grid[0])
    seen = set()
    directions = [(0, 1), (0, -1), (1, 0), (-1, 0)]

    def dfs(row: int, col: int) -> None:
        # do logic
        for dr, dc in directions:
            nr, nc = row + dr, col + dc
            if 0 <= nr < m and 0 <= nc < n and (nr, nc) not in seen:
                seen.add((nr, nc))
                dfs(nr, nc)

    ans = 0
    for i in range(m):
        for j in range(n):
            if (i, j) not in seen:
                seen.add((i, j))
                dfs(i, j)
                # update ans

    return ans`,
    java: `int m, n;
boolean[][] seen;
int[][] directions = {{0,1},{0,-1},{1,0},{-1,0}};

void dfs(int row, int col, int[][] grid) {
    // do logic
    for (int[] dir : directions) {
        int nr = row + dir[0], nc = col + dir[1];
        if (nr >= 0 && nr < m && nc >= 0 && nc < n && !seen[nr][nc]) {
            seen[nr][nc] = true;
            dfs(nr, nc, grid);
        }
    }
}

int fn(int[][] grid) {
    m = grid.length;
    n = grid[0].length;
    seen = new boolean[m][n];
    int ans = 0;

    for (int i = 0; i < m; i++) {
        for (int j = 0; j < n; j++) {
            if (!seen[i][j]) {
                seen[i][j] = true;
                dfs(i, j, grid);
                // update ans
            }
        }
    }

    return ans;
}`
  },
  {
    id: "grid_bfs", category: "Grid", name: "Grid: BFS",
    cpp: `int fn(vector<vector<int>>& grid) {
    int m = grid.size(), n = grid[0].size();
    vector<vector<bool>> seen(m, vector<bool>(n, false));
    vector<pair<int,int>> directions = {{0,1},{0,-1},{1,0},{-1,0}};
    queue<pair<int,int>> queue;
    int ans = 0;

    seen[0][0] = true;
    queue.push({0, 0});

    while (!queue.empty()) {
        auto [row, col] = queue.front();
        queue.pop();
        // do logic

        for (auto [dr, dc] : directions) {
            int nr = row + dr, nc = col + dc;
            if (nr >= 0 && nr < m && nc >= 0 && nc < n && !seen[nr][nc]) {
                seen[nr][nc] = true;
                queue.push({nr, nc});
            }
        }
    }

    return ans;
}`,
    python: `from collections import deque

def fn(grid: list) -> int:
    m, n = len(grid), len(grid[0])
    seen = {(0, 0)}
    directions = [(0, 1), (0, -1), (1, 0), (-1, 0)]
    queue = deque([(0, 0)])
    ans = 0

    while queue:
        row, col = queue.popleft()
        # do logic

        for dr, dc in directions:
            nr, nc = row + dr, col + dc
            if 0 <= nr < m and 0 <= nc < n and (nr, nc) not in seen:
                seen.add((nr, nc))
                queue.append((nr, nc))

    return ans`,
    java: `int fn(int[][] grid) {
    int m = grid.length, n = grid[0].length;
    boolean[][] seen = new boolean[m][n];
    int[][] directions = {{0,1},{0,-1},{1,0},{-1,0}};
    Queue<int[]> queue = new LinkedList<>();
    int ans = 0;

    seen[0][0] = true;
    queue.add(new int[]{0, 0});

    while (!queue.isEmpty()) {
        int[] cell = queue.poll();
        int row = cell[0], col = cell[1];
        // do logic

        for (int[] dir : directions) {
            int nr = row + dir[0], nc = col + dir[1];
            if (nr >= 0 && nr < m && nc >= 0 && nc < n && !seen[nr][nc]) {
                seen[nr][nc] = true;
                queue.add(new int[]{nr, nc});
            }
        }
    }

    return ans;
}`
  },

  // ─── Binary Search ───────────────────────────────────────────────────────────
  {
    id: "binary_search", category: "Binary Search", name: "Binary Search (Standard)",
    cpp: `int binarySearch(vector<int>& arr, int target) {
    int left = 0;
    int right = int(arr.size()) - 1;
    while (left <= right) {
        int mid = left + (right - left) / 2;
        if (arr[mid] == target) {
            return mid;
        }
        if (arr[mid] > target) {
            right = mid - 1;
        } else {
            left = mid + 1;
        }
    }

    // left is the insertion point
    return left;
}`,
    python: `def binary_search(arr: list, target: int) -> int:
    left = 0
    right = len(arr) - 1
    while left <= right:
        mid = left + (right - left) // 2
        if arr[mid] == target:
            return mid
        if arr[mid] > target:
            right = mid - 1
        else:
            left = mid + 1

    # left is the insertion point
    return left`,
    java: `int binarySearch(int[] arr, int target) {
    int left = 0;
    int right = arr.length - 1;
    while (left <= right) {
        int mid = left + (right - left) / 2;
        if (arr[mid] == target) {
            return mid;
        }
        if (arr[mid] > target) {
            right = mid - 1;
        } else {
            left = mid + 1;
        }
    }

    // left is the insertion point
    return left;
}`
  },
  {
    id: "binary_search_left", category: "Binary Search", name: "Binary Search: Left-most Insertion Point",
    cpp: `int binarySearch(vector<int>& arr, int target) {
    int left = 0;
    int right = arr.size();
    while (left < right) {
        int mid = left + (right - left) / 2;
        if (arr[mid] >= target) {
            right = mid;
        } else {
            left = mid + 1;
        }
    }

    return left;
}`,
    python: `def binary_search(arr: list, target: int) -> int:
    left = 0
    right = len(arr)
    while left < right:
        mid = left + (right - left) // 2
        if arr[mid] >= target:
            right = mid
        else:
            left = mid + 1

    return left`,
    java: `int binarySearch(int[] arr, int target) {
    int left = 0;
    int right = arr.length;
    while (left < right) {
        int mid = left + (right - left) / 2;
        if (arr[mid] >= target) {
            right = mid;
        } else {
            left = mid + 1;
        }
    }

    return left;
}`
  },
  {
    id: "binary_search_right", category: "Binary Search", name: "Binary Search: Right-most Insertion Point",
    cpp: `int binarySearch(vector<int>& arr, int target) {
    int left = 0;
    int right = arr.size();
    while (left < right) {
        int mid = left + (right - left) / 2;
        if (arr[mid] > target) {
            right = mid;
        } else {
            left = mid + 1;
        }
    }

    return left;
}`,
    python: `def binary_search(arr: list, target: int) -> int:
    left = 0
    right = len(arr)
    while left < right:
        mid = left + (right - left) // 2
        if arr[mid] > target:
            right = mid
        else:
            left = mid + 1

    return left`,
    java: `int binarySearch(int[] arr, int target) {
    int left = 0;
    int right = arr.length;
    while (left < right) {
        int mid = left + (right - left) / 2;
        if (arr[mid] > target) {
            right = mid;
        } else {
            left = mid + 1;
        }
    }

    return left;
}`
  },
  {
    id: "binary_search_greedy_min", category: "Binary Search", name: "Binary Search: Greedy (Find Minimum)",
    cpp: `int fn(vector<int>& arr) {
    int left = MINIMUM_POSSIBLE_ANSWER;
    int right = MAXIMUM_POSSIBLE_ANSWER;
    while (left <= right) {
        int mid = left + (right - left) / 2;
        if (check(mid)) {
            right = mid - 1;
        } else {
            left = mid + 1;
        }
    }

    return left;
}

bool check(int x) {
    // implement based on problem
    return BOOLEAN;
}`,
    python: `def fn(arr: list) -> int:
    left = MINIMUM_POSSIBLE_ANSWER
    right = MAXIMUM_POSSIBLE_ANSWER
    while left <= right:
        mid = left + (right - left) // 2
        if check(mid):
            right = mid - 1
        else:
            left = mid + 1

    return left

def check(x: int) -> bool:
    # implement based on problem
    return BOOLEAN`,
    java: `int fn(int[] arr) {
    int left = MINIMUM_POSSIBLE_ANSWER;
    int right = MAXIMUM_POSSIBLE_ANSWER;
    while (left <= right) {
        int mid = left + (right - left) / 2;
        if (check(mid)) {
            right = mid - 1;
        } else {
            left = mid + 1;
        }
    }

    return left;
}

boolean check(int x) {
    // implement based on problem
    return BOOLEAN;
}`
  },
  {
    id: "binary_search_greedy_max", category: "Binary Search", name: "Binary Search: Greedy (Find Maximum)",
    cpp: `int fn(vector<int>& arr) {
    int left = MINIMUM_POSSIBLE_ANSWER;
    int right = MAXIMUM_POSSIBLE_ANSWER;
    while (left <= right) {
        int mid = left + (right - left) / 2;
        if (check(mid)) {
            left = mid + 1;
        } else {
            right = mid - 1;
        }
    }

    return right;
}

bool check(int x) {
    // implement based on problem
    return BOOLEAN;
}`,
    python: `def fn(arr: list) -> int:
    left = MINIMUM_POSSIBLE_ANSWER
    right = MAXIMUM_POSSIBLE_ANSWER
    while left <= right:
        mid = left + (right - left) // 2
        if check(mid):
            left = mid + 1
        else:
            right = mid - 1

    return right

def check(x: int) -> bool:
    # implement based on problem
    return BOOLEAN`,
    java: `int fn(int[] arr) {
    int left = MINIMUM_POSSIBLE_ANSWER;
    int right = MAXIMUM_POSSIBLE_ANSWER;
    while (left <= right) {
        int mid = left + (right - left) / 2;
        if (check(mid)) {
            left = mid + 1;
        } else {
            right = mid - 1;
        }
    }

    return right;
}

boolean check(int x) {
    // implement based on problem
    return BOOLEAN;
}`
  },

  // ─── Backtracking ────────────────────────────────────────────────────────────
  {
    id: "backtracking", category: "Backtracking", name: "Backtracking",
    cpp: `int backtrack(STATE curr, OTHER_ARGUMENTS...) {
    if (BASE_CASE) {
        // modify the answer
        return 0;
    }

    int ans = 0;
    for (ITERATE_OVER_INPUT) {
        // modify the current state
        ans += backtrack(curr, OTHER_ARGUMENTS...);
        // undo the modification of the current state
    }

    return ans;
}`,
    python: `def backtrack(curr, *other_args) -> int:
    if BASE_CASE:
        # modify the answer
        return 0

    ans = 0
    for ITERATE_OVER_INPUT:
        # modify the current state
        ans += backtrack(curr, *other_args)
        # undo the modification of the current state

    return ans`,
    java: `int backtrack(STATE curr, OTHER_ARGUMENTS) {
    if (BASE_CASE) {
        // modify the answer
        return 0;
    }

    int ans = 0;
    for (ITERATE_OVER_INPUT) {
        // modify the current state
        ans += backtrack(curr, OTHER_ARGUMENTS);
        // undo the modification of the current state
    }

    return ans;
}`
  },

  // ─── Dynamic Programming ─────────────────────────────────────────────────────
  {
    id: "dp_topdown", category: "Dynamic Programming", name: "DP: Top-Down Memoization",
    cpp: `unordered_map<STATE, int> memo;

int fn(vector<int>& arr) {
    return dp(STATE_FOR_WHOLE_INPUT, arr);
}

int dp(STATE, vector<int>& arr) {
    if (BASE_CASE) {
        return 0;
    }

    if (memo.contains(STATE)) {
        return memo[STATE];
    }

    int ans = RECURRENCE_RELATION(STATE);
    memo[STATE] = ans;
    return ans;
}`,
    python: `from functools import lru_cache

def fn(arr: list) -> int:
    @lru_cache(maxsize=None)
    def dp(STATE) -> int:
        if BASE_CASE:
            return 0

        return RECURRENCE_RELATION(STATE)

    return dp(STATE_FOR_WHOLE_INPUT)`,
    java: `Map<STATE, Integer> memo = new HashMap<>();

int fn(int[] arr) {
    return dp(STATE_FOR_WHOLE_INPUT, arr);
}

int dp(STATE, int[] arr) {
    if (BASE_CASE) {
        return 0;
    }

    if (memo.containsKey(STATE)) {
        return memo.get(STATE);
    }

    int ans = RECURRENCE_RELATION(STATE);
    memo.put(STATE, ans);
    return ans;
}`
  },
  {
    id: "dp_bottomup", category: "Dynamic Programming", name: "DP: Bottom-Up (Tabulation)",
    cpp: `int fn(vector<int>& arr) {
    int n = arr.size();
    vector<int> dp(n);

    // set base cases
    dp[0] = BASE_CASE;

    for (int i = 1; i < n; i++) {
        dp[i] = RECURRENCE_RELATION(dp, i);
    }

    return dp[n - 1];
}`,
    python: `def fn(arr: list) -> int:
    n = len(arr)
    dp = [0] * n

    # set base cases
    dp[0] = BASE_CASE

    for i in range(1, n):
        dp[i] = RECURRENCE_RELATION(dp, i)

    return dp[n - 1]`,
    java: `int fn(int[] arr) {
    int n = arr.length;
    int[] dp = new int[n];

    // set base cases
    dp[0] = BASE_CASE;

    for (int i = 1; i < n; i++) {
        dp[i] = RECURRENCE_RELATION(dp, i);
    }

    return dp[n - 1];
}`
  },

  // ─── Tries ───────────────────────────────────────────────────────────────────
  {
    id: "trie", category: "Tries", name: "Build a Trie",
    cpp: `struct TrieNode {
    int data;
    unordered_map<char, TrieNode*> children;
    TrieNode() : data(0), children(unordered_map<char, TrieNode*>()) {}
};

TrieNode* buildTrie(vector<string> words) {
    TrieNode* root = new TrieNode();
    for (string word: words) {
        TrieNode* curr = root;
        for (char c: word) {
            if (!curr->children.contains(c)) {
                curr->children[c] = new TrieNode();
            }
            curr = curr->children[c];
        }
        // curr now points to end of word node
    }

    return root;
}`,
    python: `class TrieNode:
    def __init__(self):
        self.data = 0
        self.children = {}

def build_trie(words: list) -> TrieNode:
    root = TrieNode()
    for word in words:
        curr = root
        for c in word:
            if c not in curr.children:
                curr.children[c] = TrieNode()
            curr = curr.children[c]
        # curr now points to end of word node

    return root`,
    java: `class TrieNode {
    int data;
    Map<Character, TrieNode> children;
    TrieNode() { data = 0; children = new HashMap<>(); }
}

TrieNode buildTrie(String[] words) {
    TrieNode root = new TrieNode();
    for (String word : words) {
        TrieNode curr = root;
        for (char c : word.toCharArray()) {
            if (!curr.children.containsKey(c)) {
                curr.children.put(c, new TrieNode());
            }
            curr = curr.children.get(c);
        }
        // curr now points to end of word node
    }

    return root;
}`
  },

  // ─── Bit Manipulation ────────────────────────────────────────────────────────
  {
    id: "bit_tricks", category: "Bit Manipulation", name: "Bit Manipulation Tricks",
    cpp: `// Check if bit i is set
bool isSet(int n, int i) { return (n >> i) & 1; }

// Set bit i
int setBit(int n, int i) { return n | (1 << i); }

// Clear bit i
int clearBit(int n, int i) { return n & ~(1 << i); }

// Count set bits
int countBits(int n) {
    int count = 0;
    while (n) {
        n &= n - 1; // clear lowest set bit
        count++;
    }
    return count;
}

// Check power of 2
bool isPowerOfTwo(int n) { return n > 0 && (n & (n - 1)) == 0; }

// XOR: find single non-duplicate in array
int findSingle(vector<int>& arr) {
    int result = 0;
    for (int num : arr) result ^= num;
    return result;
}`,
    python: `# Check if bit i is set
def is_set(n: int, i: int) -> bool: return bool((n >> i) & 1)

# Set bit i
def set_bit(n: int, i: int) -> int: return n | (1 << i)

# Clear bit i
def clear_bit(n: int, i: int) -> int: return n & ~(1 << i)

# Count set bits
def count_bits(n: int) -> int:
    count = 0
    while n:
        n &= n - 1  # clear lowest set bit
        count += 1
    return count

# Check power of 2
def is_power_of_two(n: int) -> bool: return n > 0 and (n & (n - 1)) == 0

# XOR: find single non-duplicate in array
def find_single(arr: list) -> int:
    result = 0
    for num in arr:
        result ^= num
    return result`,
    java: `// Check if bit i is set
boolean isSet(int n, int i) { return ((n >> i) & 1) == 1; }

// Set bit i
int setBit(int n, int i) { return n | (1 << i); }

// Clear bit i
int clearBit(int n, int i) { return n & ~(1 << i); }

// Count set bits
int countBits(int n) {
    int count = 0;
    while (n != 0) {
        n &= n - 1; // clear lowest set bit
        count++;
    }
    return count;
}

// Check power of 2
boolean isPowerOfTwo(int n) { return n > 0 && (n & (n - 1)) == 0; }

// XOR: find single non-duplicate in array
int findSingle(int[] arr) {
    int result = 0;
    for (int num : arr) result ^= num;
    return result;
}`
  },
  {
    id: "fast_pow", category: "Bit Manipulation", name: "Fast Exponentiation",
    cpp: `long long fastPow(long long base, long long exp, long long mod) {
    long long result = 1;
    base %= mod;
    while (exp > 0) {
        if (exp & 1) result = result * base % mod;
        base = base * base % mod;
        exp >>= 1;
    }
    return result;
}`,
    python: `def fast_pow(base: int, exp: int, mod: int) -> int:
    result = 1
    base %= mod
    while exp > 0:
        if exp & 1:
            result = result * base % mod
        base = base * base % mod
        exp >>= 1
    return result`,
    java: `long fastPow(long base, long exp, long mod) {
    long result = 1;
    base %= mod;
    while (exp > 0) {
        if ((exp & 1) == 1) result = result * base % mod;
        base = base * base % mod;
        exp >>= 1;
    }
    return result;
}`
  },

  // ─── Segment Tree ────────────────────────────────────────────────────────────
  {
    id: "segment_tree", category: "Segment Tree", name: "Segment Tree (Range Sum + Point Update)",
    cpp: `struct SegTree {
    int n;
    vector<int> tree;

    SegTree(vector<int>& arr) {
        n = arr.size();
        tree.resize(4 * n);
        build(arr, 1, 0, n - 1);
    }

    void build(vector<int>& arr, int node, int start, int end) {
        if (start == end) {
            tree[node] = arr[start];
            return;
        }
        int mid = (start + end) / 2;
        build(arr, 2 * node, start, mid);
        build(arr, 2 * node + 1, mid + 1, end);
        tree[node] = tree[2 * node] + tree[2 * node + 1];
    }

    void update(int node, int start, int end, int idx, int val) {
        if (start == end) {
            tree[node] = val;
            return;
        }
        int mid = (start + end) / 2;
        if (idx <= mid) update(2 * node, start, mid, idx, val);
        else update(2 * node + 1, mid + 1, end, idx, val);
        tree[node] = tree[2 * node] + tree[2 * node + 1];
    }

    int query(int node, int start, int end, int l, int r) {
        if (r < start || end < l) return 0;
        if (l <= start && end <= r) return tree[node];
        int mid = (start + end) / 2;
        return query(2 * node, start, mid, l, r)
             + query(2 * node + 1, mid + 1, end, l, r);
    }

    void update(int idx, int val) { update(1, 0, n - 1, idx, val); }
    int query(int l, int r) { return query(1, 0, n - 1, l, r); }
};`,
    python: `class SegTree:
    def __init__(self, arr: list):
        self.n = len(arr)
        self.tree = [0] * (4 * self.n)
        self._build(arr, 1, 0, self.n - 1)

    def _build(self, arr: list, node: int, start: int, end: int) -> None:
        if start == end:
            self.tree[node] = arr[start]
            return
        mid = (start + end) // 2
        self._build(arr, 2 * node, start, mid)
        self._build(arr, 2 * node + 1, mid + 1, end)
        self.tree[node] = self.tree[2 * node] + self.tree[2 * node + 1]

    def _update(self, node: int, start: int, end: int, idx: int, val: int) -> None:
        if start == end:
            self.tree[node] = val
            return
        mid = (start + end) // 2
        if idx <= mid:
            self._update(2 * node, start, mid, idx, val)
        else:
            self._update(2 * node + 1, mid + 1, end, idx, val)
        self.tree[node] = self.tree[2 * node] + self.tree[2 * node + 1]

    def _query(self, node: int, start: int, end: int, l: int, r: int) -> int:
        if r < start or end < l:
            return 0
        if l <= start and end <= r:
            return self.tree[node]
        mid = (start + end) // 2
        return (self._query(2 * node, start, mid, l, r)
              + self._query(2 * node + 1, mid + 1, end, l, r))

    def update(self, idx: int, val: int) -> None:
        self._update(1, 0, self.n - 1, idx, val)

    def query(self, l: int, r: int) -> int:
        return self._query(1, 0, self.n - 1, l, r)`,
    java: `class SegTree {
    int n;
    int[] tree;

    SegTree(int[] arr) {
        n = arr.length;
        tree = new int[4 * n];
        build(arr, 1, 0, n - 1);
    }

    void build(int[] arr, int node, int start, int end) {
        if (start == end) {
            tree[node] = arr[start];
            return;
        }
        int mid = (start + end) / 2;
        build(arr, 2 * node, start, mid);
        build(arr, 2 * node + 1, mid + 1, end);
        tree[node] = tree[2 * node] + tree[2 * node + 1];
    }

    void update(int node, int start, int end, int idx, int val) {
        if (start == end) {
            tree[node] = val;
            return;
        }
        int mid = (start + end) / 2;
        if (idx <= mid) update(2 * node, start, mid, idx, val);
        else update(2 * node + 1, mid + 1, end, idx, val);
        tree[node] = tree[2 * node] + tree[2 * node + 1];
    }

    int query(int node, int start, int end, int l, int r) {
        if (r < start || end < l) return 0;
        if (l <= start && end <= r) return tree[node];
        int mid = (start + end) / 2;
        return query(2 * node, start, mid, l, r)
             + query(2 * node + 1, mid + 1, end, l, r);
    }

    void update(int idx, int val) { update(1, 0, n - 1, idx, val); }
    int query(int l, int r) { return query(1, 0, n - 1, l, r); }
}`
  },
];

const CATEGORIES = [...new Set(TEMPLATES.map(t => t.category))];
const FORMULAS = [
  // ─── Subarray Index Formulas ────────────────────────────────────────────────
  {
    id: "f_subarray_length",
    category: "Subarray Indices",
    question: "What is the length of a subarray from index left to right (inclusive)?",
    answer: "right - left + 1"
  },
  {
    id: "f_subarrays_ending_at_right",
    category: "Subarray Indices",
    question: "How many subarrays end at index right, given a valid window starting at left?",
    answer: "right - left + 1\n\nThese are: [right], [left+1..right], ..., [left..right]"
  },
  {
    id: "f_subarrays_exactly_k",
    category: "Subarray Indices",
    question: "How many subarrays of length exactly k exist in an array of size n?",
    answer: "n - k + 1"
  },
  {
    id: "f_total_subarrays",
    category: "Subarray Indices",
    question: "How many total subarrays exist in an array of size n?",
    answer: "n * (n + 1) / 2"
  },
  {
    id: "f_mid_no_overflow",
    category: "Subarray Indices",
    question: "How do you calculate the mid index between left and right without integer overflow?",
    answer: "left + (right - left) / 2\n\nDo NOT use (left + right) / 2 — can overflow when left + right > INT_MAX"
  },
  {
    id: "f_flat_index",
    category: "2D Matrix",
    question: "How do you convert (row, col) to a flat 1D index in a matrix with numCols columns?",
    answer: "row * numCols + col"
  },
  {
    id: "f_cell_from_flat",
    category: "2D Matrix",
    question: "Given a flat index idx in a matrix with numCols columns, what is the (row, col)?",
    answer: "row = idx / numCols\ncol = idx % numCols"
  },
  {
    id: "f_prefix_range",
    category: "Prefix Sum",
    question: "Given a prefix sum array, what is the sum of subarray arr[left..right] inclusive?",
    answer: "prefix[right + 1] - prefix[left]   (1-indexed prefix sum, prefix[0] = 0)\n\nOr with 0-indexed prefix sum:\nprefix[right] - prefix[left - 1]   (if left > 0)\nprefix[right]                        (if left == 0)\n\nEquivalent: prefix[right] - prefix[left] + arr[left]"
  },
  {
    id: "f_prefix_mod",
    category: "Prefix Sum",
    question: "How do you count subarrays with sum divisible by k using prefix sums?",
    answer: "Store counts of (prefix_sum % k) in a hashmap.\nFor each index, ans += counts[curr % k].\nInitialize counts[0] = 1.\n\nReason: (prefix[j] - prefix[i]) % k == 0  iff  prefix[j] % k == prefix[i] % k"
  },
];

const FORMULA_CATEGORIES = [...new Set(FORMULAS.map(f => f.category))];

const FORMULA_SYSTEM_PROMPT = `You are grading a student's recall of algorithm formulas and index math.
For each formula question, compare the student's answer to the reference answer.
Score each out of 100. Be lenient on wording — what matters is correctness of the formula/concept.

Do NOT deduct for:
  - Different but equivalent expressions (e.g. n*(n+1)/2 vs n*n/2 + n/2)
  - Missing explanation if the formula itself is correct
  - Minor wording differences
  - Variable name differences if the formula structure is right

DO deduct for:
  - Wrong formula
  - Off-by-one errors in the formula
  - Missing a critical case (e.g. forgetting the left==0 case for prefix sum)

Respond ONLY in this exact JSON (no markdown, no backticks):
{"results":[{"formula_id":"id","question":"short question","score":85,"mistakes":[{"severity":"critical|minor","description":"what was wrong"}],"feedback":"one sentence"}],"overall_score":88,"overall_feedback":"1-2 sentences"}`;



const NAV_ITEMS = [
  ...CATEGORIES.map(c => ({ id: c, label: c, type: "topic" })),
  { type: "divider" },
  { id: "formulas",  label: "Formulas",   type: "special" },
  { id: "reference", label: "Reference",  type: "special" },
  { id: "scores",    label: "Scores",     type: "special" },
];

const SYSTEM_PROMPTS = {
  cpp: `You are a strict but fair C++ DSA code reviewer. The user is practicing writing algorithm templates from memory.

Grade each submitted template against its reference. Identify ALL mistakes.
Score each out of 100:
  - Critical logic error (wrong condition, missing key line): -15 to -25
  - Wrong variable name or data structure type: -5 to -10
  - Missing int() cast when subtracting from arr.size() (e.g. arr.size()-1 instead of int(arr.size())-1, causes unsigned wraparound): -3
  - Broken syntax or missing semicolons: -2 to -5
Do NOT deduct for — and do NOT list these as mistakes at all:
  - Missing int() cast in comparisons like i < arr.size() (safe)
  - Comment wording that doesn't change meaning
  - Extra correct comments
  - Placeholder casing (condition vs CONDITION)
  - Minor spacing or formatting differences
  - Extra parameters that don't break the core logic (e.g. adding int k to a sliding window fn)
  - Renaming generic placeholders like fn or arr to something more descriptive
  - Variable name abbreviations where meaning is identical (cur/curr, res/result, len/length, sz/size, ans/result, etc.) — EXAMPLE: if reference uses 'curr' and user writes 'cur', this is NOT a mistake, do not mention it
  - Any purely stylistic difference that does not affect correctness or logic
DO flag comments that describe incorrect behavior.
Only score templates the user actually attempted.

IMPORTANT - before marking something critical, verify it is actually wrong:
  - Mathematically equivalent expressions are CORRECT even if they look different from the reference.
  - Combining multiple functions into one is valid as long as the logic is correct — do NOT penalize for different but correct structure.
  - If you are unsure whether an expression is equivalent, work it out before flagging it.

IMPORTANT - before marking something critical, verify it is actually wrong:
  - Mathematically equivalent expressions are CORRECT even if they look different from the reference. SPECIFIC EXAMPLE: prefix[right] - prefix[left] + arr[left] and prefix[right] - prefix[left] + nums[left] are both identical to prefix[right] - prefix[left-1]. Any of these must score 100 — do NOT flag them, do NOT mention them, do NOT call them deviations from standard structure.
  - Combining multiple functions into one is COMPLETELY VALID as long as the logic is correct. The reference may split things into helper functions for clarity, but combining them is not a mistake. Do NOT flag this at all — not as critical, not as minor, not as style.
  - Different but logically correct structure is never a mistake.
  - If you are unsure whether an expression is equivalent, work it out algebraically before flagging it.
  - When you find yourself writing "combined functions" or "missing separate function" in a mistake — stop, that is not a mistake.

Respond ONLY in this exact JSON (no markdown, no backticks):
{"results":[{"template_id":"id","template_name":"name","score":85,"mistakes":[{"severity":"critical|minor|style","description":"what was wrong","line":"offending line"}],"feedback":"one sentence"}],"overall_score":88,"overall_feedback":"2-3 sentences","strong_areas":["areas"],"weak_areas":["areas"]}`,

  python: `You are a strict but fair Python DSA code reviewer. The user is practicing writing algorithm templates from memory.

Grade each submitted template against its reference. Identify ALL mistakes.
Score each out of 100:
  - Critical logic error (wrong condition, missing key line, wrong algorithm): -15 to -25
  - Wrong variable name, wrong data structure (e.g. list instead of deque for queue): -5 to -10
  - Using / instead of // for integer division: -5
  - Forgetting to negate values for max-heap simulation with heapq: -8
  - Missing import (e.g. from collections import deque, import heapq): -3
  - Broken syntax: -2 to -5
Do NOT deduct for — and do NOT list these as mistakes at all:
  - Comment wording that doesn't change meaning
  - Extra correct comments
  - Placeholder casing differences
  - Minor spacing or formatting differences
  - Missing type hints (they are optional)
  - Extra parameters that don't break the core logic (e.g. adding k to a sliding window fn)
  - Renaming generic placeholders like fn or arr to something more descriptive
  - Variable name abbreviations where meaning is identical (cur/curr, res/result, len/length, etc.) — EXAMPLE: if reference uses 'curr' and user writes 'cur', this is NOT a mistake, do not mention it
  - Any purely stylistic difference that does not affect correctness or logic
DO flag comments that describe incorrect behavior.
Only score templates the user actually attempted.

Respond ONLY in this exact JSON (no markdown, no backticks):
{"results":[{"template_id":"id","template_name":"name","score":85,"mistakes":[{"severity":"critical|minor|style","description":"what was wrong","line":"offending line"}],"feedback":"one sentence"}],"overall_score":88,"overall_feedback":"2-3 sentences","strong_areas":["areas"],"weak_areas":["areas"]}`,

  java: `You are a strict but fair Java DSA code reviewer. The user is practicing writing algorithm templates from memory.

Grade each submitted template against its reference. Identify ALL mistakes.
Score each out of 100:
  - Critical logic error (wrong condition, missing key line, wrong algorithm): -15 to -25
  - Wrong variable name, wrong data structure (e.g. using ArrayList where ArrayDeque is needed for stack): -5 to -10
  - Missing import statement (e.g. import java.util.*): -3
  - Using wrong method name (e.g. add vs offer, remove vs poll): -3 to -5
  - Broken syntax or missing semicolons: -2 to -5
Do NOT deduct for — and do NOT list these as mistakes at all:
  - Comment wording that doesn't change meaning
  - Extra correct comments
  - Placeholder casing (condition vs CONDITION)
  - Minor spacing or formatting differences
  - Extra parameters that don't break the core logic (e.g. adding int k to a sliding window fn)
  - Renaming generic placeholders like fn or arr to something more descriptive
  - Variable name abbreviations where meaning is identical (cur/curr, res/result, len/length, sz/size, ans/result, etc.) — EXAMPLE: if reference uses 'curr' and user writes 'cur', this is NOT a mistake, do not mention it
  - Using Stack vs Deque/ArrayDeque for stack operations (both are acceptable)
  - Using LinkedList vs ArrayDeque for queue operations (both are acceptable)
  - Any purely stylistic difference that does not affect correctness or logic
  - Access modifier differences (public/private/package-private)
DO flag comments that describe incorrect behavior.
Only score templates the user actually attempted.

IMPORTANT - before marking something critical, verify it is actually wrong:
  - Mathematically equivalent expressions are CORRECT even if they look different from the reference.
  - Combining multiple functions into one is valid as long as the logic is correct — do NOT penalize for different but correct structure.
  - Different but logically correct structure is never a mistake.
  - If you are unsure whether an expression is equivalent, work it out algebraically before flagging it.
  - When you find yourself writing "combined functions" or "missing separate function" in a mistake — stop, that is not a mistake.

Respond ONLY in this exact JSON (no markdown, no backticks):
{"results":[{"template_id":"id","template_name":"name","score":85,"mistakes":[{"severity":"critical|minor|style","description":"what was wrong","line":"offending line"}],"feedback":"one sentence"}],"overall_score":88,"overall_feedback":"2-3 sentences","strong_areas":["areas"],"weak_areas":["areas"]}`
};

export default function DSATracker() {
  const [activeTab, setActiveTab]           = useState("Arrays");
  const [lang, setLang]                     = useState("cpp");
  const [submissions, setSubmissions]       = useState({});
  const [results, setResults]               = useState({});
  const [loadingCat, setLoadingCat]         = useState(null);
  const [formulaSubmissions, setFormulaSubmissions] = useState({});
  const [formulaResults, setFormulaResults]         = useState(null);
  const [loadingFormulas, setLoadingFormulas]       = useState(false);
  const [formulaCategory, setFormulaCategory]       = useState("All");
  const [loadingTemplate, setLoadingTemplate] = useState(null);
  const [scores, setScores]                 = useState([]);
  const [storageLoading, setStorageLoading] = useState(true);
  const [expandedRef, setExpandedRef]       = useState(null);
  const [refCategory, setRefCategory]       = useState("All");
  const [collapsed, setCollapsed]           = useState(() => Object.fromEntries(TEMPLATES.map(t => [t.id, true])));

  const toggleCollapse = (id) => setCollapsed(prev => ({ ...prev, [id]: !prev[id] }));

  async function loadScores() {
    try {
      const res = await window.storage.get("dsa_scores_v2");
      if (res?.value) setScores(JSON.parse(res.value));
    } catch { /* storage unavailable */ }
    setStorageLoading(false);
  }

  useEffect(() => { loadScores(); }, []);

  // Reset submissions and results when language changes
  useEffect(() => {
    setSubmissions({});
    setResults({});
  }, [lang]);

  async function saveScore(entry) {
    const updated = [entry, ...scores].slice(0, 60);
    setScores(updated);
    try { await window.storage.set("dsa_scores_v2", JSON.stringify(updated)); } catch { /* storage unavailable */ }
  }

  async function handleFormulaSubmit(formulaId = null) {
    const toGrade = formulaId
      ? FORMULAS.filter(f => f.id === formulaId && formulaSubmissions[f.id]?.trim())
      : FORMULAS.filter(f => (formulaCategory === "All" || f.category === formulaCategory) && formulaSubmissions[f.id]?.trim());
    if (!toGrade.length) return;
    setLoadingFormulas(formulaId || true);

    const refBlock = toGrade.map(f => "[ID: " + f.id + "]\n[Q: " + f.question + "]\n[A: " + f.answer + "]").join("\n\n");
    const subBlock = toGrade.map(f => "[ID: " + f.id + "]\n[Q: " + f.question + "]\n[Student answer: " + formulaSubmissions[f.id] + "]").join("\n\n");

    try {
      const resp = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-api-key": import.meta.env.VITE_ANTHROPIC_API_KEY,
          "anthropic-version": "2023-06-01",
          "anthropic-dangerous-direct-browser-access": "true",
        },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 1000,
          system: FORMULA_SYSTEM_PROMPT,
          messages: [{ role: "user", content: `REFERENCE:\n${refBlock}\n\n---\nSUBMISSIONS:\n${subBlock}` }]
        })
      });
      const data = await resp.json();
      const text = data.content.map(b => b.text || "").join("");
      const parsed = JSON.parse(text.replace(/```json|```/g, "").trim());
      if (formulaId) {
        setFormulaResults(prev => {
          const existing = prev || { results: [] };
          const filtered = existing.results.filter(r => r.formula_id !== formulaId);
          return { ...existing, results: [...filtered, ...parsed.results] };
        });
      } else {
        setFormulaResults(parsed);
      }
    } catch (e) {
      console.error(e);
    }
    setLoadingFormulas(false);
  }

  async function handleSubmit(templateId = null) {
    const catTemplates = TEMPLATES.filter(t => t.category === activeTab);
    const attempted = templateId
      ? catTemplates.filter(t => t.id === templateId && submissions[t.id]?.trim())
      : catTemplates.filter(t => submissions[t.id]?.trim());
    if (!attempted.length) return;

    if (templateId) setLoadingTemplate(templateId);
    else setLoadingCat(activeTab);

    const refBlock = attempted.map(t =>
      `[ID: ${t.id}]\n[Name: ${t.name}]\n\`\`\`\n${t[lang]}\n\`\`\``
    ).join("\n\n");
    const subBlock = attempted.map(t =>
      `[ID: ${t.id}]\n[Name: ${t.name}]\n\`\`\`\n${submissions[t.id]}\n\`\`\``
    ).join("\n\n");

    try {
      const resp = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-api-key": import.meta.env.VITE_ANTHROPIC_API_KEY,
          "anthropic-version": "2023-06-01",
          "anthropic-dangerous-direct-browser-access": "true",
        },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 1000,
          system: SYSTEM_PROMPTS[lang],
          messages: [{ role: "user", content: `REFERENCE:\n${refBlock}\n\n---\nSUBMISSION:\n${subBlock}` }]
        })
      });
      const data = await resp.json();
      const text = data.content.map(b => b.text || "").join("");
      const parsed = JSON.parse(text.replace(/```json|```/g, "").trim());

      if (templateId) {
        setResults(prev => {
          const existing = prev[activeTab] || { results: [], overall_score: 0, overall_feedback: "", strong_areas: [], weak_areas: [] };
          const filtered = (existing.results || []).filter(r => r.template_id !== templateId);
          return { ...prev, [activeTab]: { ...existing, results: [...filtered, ...parsed.results] } };
        });
      } else {
        setResults(prev => ({ ...prev, [activeTab]: parsed }));
        await saveScore({
          date: new Date().toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }),
          // eslint-disable-next-line react-hooks/purity -- called from event handler, not render
          timestamp: Date.now(),
          lang,
          category: activeTab,
          overall_score: parsed.overall_score,
          templates_attempted: parsed.results.length,
          weak_areas: parsed.weak_areas || [],
          strong_areas: parsed.strong_areas || [],
        });
      }
    } catch {
      setResults(prev => ({ ...prev, [activeTab]: { ...(prev[activeTab] || {}), error: "Failed to grade. Please try again." } }));
    }
    if (templateId) setLoadingTemplate(null);
    else setLoadingCat(null);
  }

    function handleEditorKeyDown(e, id) {
    const el = e.target;
    const value = el.value;
    const start = el.selectionStart;
    const end = el.selectionEnd;
    const PAIRS = { '{': '}', '(': ')', '[': ']', '"': '"', "'": "'" };
    const CLOSERS = new Set(['}', ')', ']']);

    if (e.key === 'Tab') {
      e.preventDefault();
      setSubmissions(prev => ({ ...prev, [id]: value.substring(0, start) + '    ' + value.substring(end) }));
      requestAnimationFrame(() => { el.selectionStart = el.selectionEnd = start + 4; });
      return;
    }
    if (e.key === 'Enter') {
      e.preventDefault();
      const lineStart = value.lastIndexOf('\n', start - 1) + 1;
      const indent = (value.substring(lineStart, start).match(/^(\s*)/) || ['', ''])[1];
      const before = value[start - 1], after = value[start];
      if (before === '{' && after === '}') {
        const insert = '\n' + indent + '    ' + '\n' + indent;
        setSubmissions(prev => ({ ...prev, [id]: value.substring(0, start) + insert + value.substring(end) }));
        requestAnimationFrame(() => { el.selectionStart = el.selectionEnd = start + indent.length + 5; });
      } else {
        const insert = '\n' + indent;
        setSubmissions(prev => ({ ...prev, [id]: value.substring(0, start) + insert + value.substring(end) }));
        requestAnimationFrame(() => { el.selectionStart = el.selectionEnd = start + insert.length; });
      }
      return;
    }
    if (PAIRS[e.key]) {
      if ((e.key === '"' || e.key === "'") && value[start] === e.key) {
        e.preventDefault();
        requestAnimationFrame(() => { el.selectionStart = el.selectionEnd = start + 1; });
        return;
      }
      e.preventDefault();
      setSubmissions(prev => ({ ...prev, [id]: value.substring(0, start) + e.key + PAIRS[e.key] + value.substring(end) }));
      requestAnimationFrame(() => { el.selectionStart = el.selectionEnd = start + 1; });
      return;
    }
    if (CLOSERS.has(e.key) && value[start] === e.key) {
      e.preventDefault();
      requestAnimationFrame(() => { el.selectionStart = el.selectionEnd = start + 1; });
      return;
    }
    if (e.key === 'Backspace' && start === end && start > 0) {
      const L = value[start - 1], R = value[start];
      if (PAIRS[L] && PAIRS[L] === R) {
        e.preventDefault();
        setSubmissions(prev => ({ ...prev, [id]: value.substring(0, start - 1) + value.substring(start + 1) }));
        requestAnimationFrame(() => { el.selectionStart = el.selectionEnd = start - 1; });
      }
    }
  }

  const scoreColor = s => s >= 90 ? "#22c55e" : s >= 75 ? "#f59e0b" : s >= 60 ? "#f97316" : "#ef4444";
  const severityColor = s => s === "critical" ? "#ef4444" : s === "minor" ? "#f59e0b" : "#94a3b8";
  const avgScore = scores.length ? Math.round(scores.reduce((a, b) => a + b.overall_score, 0) / scores.length) : null;

  const isTopicTab = activeTab !== "reference" && activeTab !== "scores" && activeTab !== "formulas";
  const catTemplates = isTopicTab ? TEMPLATES.filter(t => t.category === activeTab) : [];
  const catResult = results[activeTab];
  const loading = loadingCat === activeTab;
  const filledCount = catTemplates.filter(t => submissions[t.id]?.trim()).length;

  const langColors = { cpp: { border: "#388bfd", bg: "#1f3a5f", text: "#58a6ff" }, python: { border: "#a78bfa", bg: "#2d1f4a", text: "#a78bfa" }, java: { border: "#f97316", bg: "#3d1f00", text: "#f97316" } };
  const langBtnStyle = (l) => ({
    padding: "3px 10px", fontSize: "11px", fontFamily: "inherit", cursor: "pointer",
    border: "1px solid " + (lang === l ? langColors[l].border : "#30363d"),
    background: lang === l ? langColors[l].bg : "transparent",
    color: lang === l ? langColors[l].text : "#8b949e",
    borderRadius: "5px", transition: "all 0.15s"
  });
  const langLabel = lang === "cpp" ? "C++" : lang === "python" ? "Python" : "Java";

  return (
    <div style={{ display: "flex", width: "100%", minHeight: "100vh", background: "#0d1117", color: "#e6edf3", fontFamily: "'JetBrains Mono','Fira Code','Courier New',monospace", fontSize: "13px" }}>

      {/* Sidebar */}
      <div style={{ width: "190px", minWidth: "190px", background: "#161b22", borderRight: "1px solid #21262d", height: "100vh", position: "sticky", top: 0, overflowY: "auto", flexShrink: 0, display: "flex", flexDirection: "column" }}>
        <div style={{ padding: "14px 12px 10px", borderBottom: "1px solid #21262d" }}>
          <div style={{ fontWeight: "700", fontSize: "13px", color: "#58a6ff" }}>⚡ DSA Drill</div>
          <div style={{ display: "flex", gap: "5px", marginTop: "8px" }}>
            <button onClick={() => setLang("cpp")}    style={langBtnStyle("cpp")}>C++</button>
            <button onClick={() => setLang("python")} style={langBtnStyle("python")}>Python</button>
            <button onClick={() => setLang("java")}   style={langBtnStyle("java")}>Java</button>
          </div>
        </div>
        <div style={{ flex: 1, overflowY: "auto", padding: "6px 0" }}>
          {NAV_ITEMS.map((item, idx) => {
            if (item.type === "divider") return <div key={idx} style={{ height: "1px", background: "#21262d", margin: "5px 0" }} />;
            const isActive = activeTab === item.id;
            const catCount = item.type === "topic" ? TEMPLATES.filter(t => t.category === item.id).length : null;
            const catScore = item.type === "topic" && results[item.id] ? results[item.id].overall_score : null;
            return (
              <button key={item.id} onClick={() => setActiveTab(item.id)} style={{
                width: "100%", display: "flex", alignItems: "center", justifyContent: "space-between",
                padding: "6px 12px", background: isActive ? "#1f3a5f" : "transparent",
                border: "none", borderLeft: isActive ? "2px solid #388bfd" : "2px solid transparent",
                color: isActive ? "#58a6ff" : item.type === "special" ? "#8b949e" : "#c9d1d9",
                cursor: "pointer", fontFamily: "inherit", fontSize: "12px", textAlign: "left",
              }}>
                <span>{item.label}</span>
                {catScore !== null
                  ? <span style={{ fontSize: "10px", fontWeight: "700", color: scoreColor(catScore) }}>{catScore}</span>
                  : catCount !== null
                    ? <span style={{ fontSize: "10px", color: "#484f58" }}>{catCount}</span>
                    : null}
              </button>
            );
          })}
        </div>
      </div>

      {/* Main */}
      <div style={{ flex: 1, overflowY: "auto", paddingBottom: isTopicTab ? "64px" : "0" }}>

        {/* Topic tab */}
        {isTopicTab && (
          <div style={{ padding: "20px 24px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "16px" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
                <div>
                  <div style={{ fontWeight: "700", fontSize: "17px", color: "#e6edf3" }}>{activeTab}</div>
                  <div style={{ color: "#484f58", fontSize: "11px", marginTop: "2px" }}>
                    {catTemplates.length} templates &middot; <span style={{ color: langColors[lang].text }}>{langLabel}</span>
                  </div>
                </div>
                <div style={{ display: "flex", gap: "6px" }}>
                  <button onClick={() => { const all = {}; catTemplates.forEach(t => { all[t.id] = false; }); setCollapsed(all); }} style={{ padding: "3px 9px", fontSize: "10px", fontFamily: "inherit", cursor: "pointer", border: "1px solid #30363d", background: "transparent", color: "#8b949e", borderRadius: "4px" }}>expand all</button>
                  <button onClick={() => { const all = {}; catTemplates.forEach(t => { all[t.id] = true; }); setCollapsed(all); }} style={{ padding: "3px 9px", fontSize: "10px", fontFamily: "inherit", cursor: "pointer", border: "1px solid #30363d", background: "transparent", color: "#8b949e", borderRadius: "4px" }}>collapse all</button>
                </div>
              </div>
              {catResult && !catResult.error && (
                <div style={{ textAlign: "right" }}>
                  <div style={{ fontSize: "30px", fontWeight: "700", color: scoreColor(catResult.overall_score), lineHeight: 1 }}>
                    {catResult.overall_score}<span style={{ fontSize: "13px", color: "#484f58" }}>/100</span>
                  </div>
                  <div style={{ color: "#8b949e", fontSize: "11px", maxWidth: "300px", marginTop: "4px" }}>{catResult.overall_feedback}</div>
                  <div style={{ display: "flex", gap: "4px", flexWrap: "wrap", justifyContent: "flex-end", marginTop: "4px" }}>
                    {catResult.strong_areas?.map(a => <span key={a} style={{ background: "#1a2f1a", border: "1px solid #2ea043", borderRadius: "3px", padding: "1px 6px", fontSize: "10px", color: "#3fb950" }}>+ {a}</span>)}
                    {catResult.weak_areas?.map(a => <span key={a} style={{ background: "#2d1a1a", border: "1px solid #6e2020", borderRadius: "3px", padding: "1px 6px", fontSize: "10px", color: "#f85149" }}>- {a}</span>)}
                  </div>
                </div>
              )}
            </div>
            {catResult?.error && <div style={{ color: "#f85149", fontSize: "12px", marginBottom: "12px" }}>{catResult.error}</div>}

            <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
              {catTemplates.map(t => {
                const r = catResult?.results?.find(x => x.template_id === t.id);
                const filled = !!submissions[t.id]?.trim();
                const isCollapsed = !!collapsed[t.id];
                const borderColor = r ? (r.score >= 90 ? "#2ea043" : r.score >= 70 ? "#9e6a03" : "#6e2020") : filled ? "#388bfd" : "#30363d";
                return (
                  <div key={t.id} style={{
                    background: "#161b22",
                    border: "1px solid " + borderColor,
                    borderRadius: "8px", overflow: "hidden",
                    minHeight: isCollapsed ? "auto" : "calc(100vh - 160px)",
                    display: "flex", flexDirection: "column"
                  }}>
                    <div
                      onClick={() => toggleCollapse(t.id)}
                      style={{ padding: "10px 14px", display: "flex", justifyContent: "space-between", alignItems: "center", background: "#0d1117", borderBottom: isCollapsed ? "none" : "1px solid #21262d", cursor: "pointer", userSelect: "none" }}
                    >
                      <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                        <span style={{ color: "#484f58", fontSize: "12px", lineHeight: 1 }}>{isCollapsed ? "▶" : "▼"}</span>
                        <span style={{ color: "#c9d1d9", fontSize: "13px", fontWeight: "600" }}>{t.name}</span>
                        {filled && !r && <span style={{ fontSize: "10px", color: "#388bfd", background: "#1f3a5f", border: "1px solid #388bfd", borderRadius: "3px", padding: "1px 6px" }}>draft</span>}
                      </div>
                      <div style={{ display: "flex", alignItems: "center", gap: "8px" }} onClick={e => e.stopPropagation()}>
                        {r && <span style={{ fontSize: "15px", fontWeight: "700", color: scoreColor(r.score) }}>{r.score}/100</span>}
                        {r && r.mistakes?.length === 0 && <span style={{ fontSize: "11px", color: "#3fb950" }}>✓ perfect</span>}
                        {filled && (
                          <button
                            onClick={e => { e.stopPropagation(); handleSubmit(t.id); }}
                            disabled={loadingTemplate === t.id}
                            style={{
                              padding: "3px 10px", fontSize: "11px", fontFamily: "inherit", cursor: loadingTemplate === t.id ? "not-allowed" : "pointer",
                              border: "1px solid " + langColors[lang].border,
                              background: loadingTemplate === t.id ? "#1f3a5f" : "transparent",
                              color: loadingTemplate === t.id ? "#58a6ff" : langColors[lang].text,
                              borderRadius: "4px", display: "flex", alignItems: "center", gap: "5px"
                            }}
                          >
                            {loadingTemplate === t.id
                              ? <><span style={{ display: "inline-block", width: "9px", height: "9px", border: "2px solid #58a6ff", borderTop: "2px solid transparent", borderRadius: "50%", animation: "spin 0.8s linear infinite" }} />grading...</>
                              : "grade →"}
                          </button>
                        )}
                      </div>
                    </div>
                    {!isCollapsed && (
                      <>
                        <textarea
                          value={submissions[t.id] || ""}
                          onChange={e => setSubmissions(prev => ({ ...prev, [t.id]: e.target.value }))}
                          onKeyDown={e => handleEditorKeyDown(e, t.id)}
                          onClick={e => e.stopPropagation()}
                          placeholder={"// " + t.name + " -- write from memory"}
                          style={{ flex: 1, width: "100%", minHeight: "400px", background: "#161b22", border: "none", color: "#79c0ff", fontFamily: "inherit", fontSize: "13px", padding: "14px 16px", resize: "none", outline: "none", boxSizing: "border-box", lineHeight: "1.8" }}
                        />
                        {r && (
                          <div style={{ borderTop: "1px solid #21262d", padding: "10px 14px", background: "#0d1117" }}>
                            <div style={{ color: r.mistakes?.length === 0 ? "#3fb950" : "#8b949e", fontSize: "12px", fontStyle: "italic", marginBottom: r.mistakes?.length > 0 ? "8px" : 0 }}>
                              {r.mistakes?.length === 0 ? "✓ " : ""}{r.feedback}
                            </div>
                            {r.mistakes?.map((m, i) => (
                              <div key={i} style={{ display: "flex", gap: "8px", alignItems: "flex-start", marginTop: "6px" }}>
                                <span style={{ fontSize: "10px", color: severityColor(m.severity), border: "1px solid " + severityColor(m.severity), borderRadius: "3px", padding: "1px 5px", whiteSpace: "nowrap", marginTop: "1px", minWidth: "50px", textAlign: "center" }}>{m.severity}</span>
                                <div>
                                  <span style={{ color: "#c9d1d9", fontSize: "12px" }}>{m.description}</span>
                                  {m.line && <code style={{ display: "block", color: "#f85149", fontSize: "11px", marginTop: "3px", background: "#1c1c1c", padding: "3px 8px", borderRadius: "3px" }}>{m.line}</code>}
                                </div>
                              </div>
                            ))}
                          </div>
                        )}
                      </>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Formulas tab */}
        {activeTab === "formulas" && (
          <div style={{ padding: "20px 24px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "14px" }}>
              <div>
                <div style={{ fontWeight: "700", fontSize: "17px", color: "#e6edf3" }}>Formulas</div>
                <div style={{ color: "#484f58", fontSize: "11px", marginTop: "2px" }}>Type the answer from memory — no peeking</div>
              </div>
              <button
                onClick={() => handleFormulaSubmit()}
                disabled={loadingFormulas || !FORMULAS.some(f => (formulaCategory === "All" || f.category === formulaCategory) && formulaSubmissions[f.id]?.trim())}
                style={{
                  padding: "7px 16px", fontSize: "12px", fontFamily: "inherit", cursor: "pointer",
                  border: "1px solid #2ea043", background: loadingFormulas ? "#1f3a5f" : "#238636",
                  color: "#fff", borderRadius: "6px", fontWeight: "600",
                  display: "flex", alignItems: "center", gap: "6px"
                }}
              >
                {loadingFormulas === true
                  ? <><span style={{ display: "inline-block", width: "9px", height: "9px", border: "2px solid #58a6ff", borderTop: "2px solid transparent", borderRadius: "50%", animation: "spin 0.8s linear infinite" }} />Grading...</>
                  : "Grade All →"}
              </button>
            </div>

            {/* Category filter */}
            <div style={{ display: "flex", gap: "5px", flexWrap: "wrap", marginBottom: "16px" }}>
              {["All", ...FORMULA_CATEGORIES].map(cat => (
                <button key={cat} onClick={() => setFormulaCategory(cat)} style={{
                  padding: "3px 10px", borderRadius: "20px", fontSize: "11px", fontFamily: "inherit", cursor: "pointer",
                  border: "1px solid " + (formulaCategory === cat ? "#388bfd" : "#30363d"),
                  background: formulaCategory === cat ? "#1f3a5f" : "transparent",
                  color: formulaCategory === cat ? "#58a6ff" : "#8b949e",
                }}>{cat}</button>
              ))}
            </div>

            {formulaResults?.overall_feedback && (
              <div style={{ background: "#161b22", border: "1px solid #30363d", borderRadius: "8px", padding: "10px 14px", marginBottom: "14px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span style={{ color: "#8b949e", fontSize: "12px", fontStyle: "italic" }}>{formulaResults.overall_feedback}</span>
                <span style={{ fontSize: "22px", fontWeight: "700", color: scoreColor(formulaResults.overall_score) }}>{formulaResults.overall_score}/100</span>
              </div>
            )}

            <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
              {FORMULAS.filter(f => formulaCategory === "All" || f.category === formulaCategory).map(f => {
                const r = formulaResults?.results?.find(x => x.formula_id === f.id);
                const filled = !!formulaSubmissions[f.id]?.trim();
                const isLoading = loadingFormulas === f.id;
                return (
                  <div key={f.id} style={{
                    background: "#161b22",
                    border: "1px solid " + (r ? (r.score >= 90 ? "#2ea043" : r.score >= 70 ? "#9e6a03" : "#6e2020") : filled ? "#388bfd" : "#30363d"),
                    borderRadius: "8px", overflow: "hidden"
                  }}>
                    {/* Question header */}
                    <div style={{ padding: "10px 14px", background: "#0d1117", borderBottom: "1px solid #21262d", display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                      <div style={{ flex: 1 }}>
                        <span style={{ fontSize: "10px", color: "#484f58", marginRight: "8px" }}>{f.category}</span>
                        <span style={{ color: "#e6edf3", fontSize: "13px", fontWeight: "600" }}>{f.question}</span>
                      </div>
                      <div style={{ display: "flex", alignItems: "center", gap: "8px", marginLeft: "12px", flexShrink: 0 }}>
                        {r && <span style={{ fontSize: "14px", fontWeight: "700", color: scoreColor(r.score) }}>{r.score}/100</span>}
                        {filled && (
                          <button
                            onClick={() => handleFormulaSubmit(f.id)}
                            disabled={isLoading}
                            style={{
                              padding: "3px 10px", fontSize: "11px", fontFamily: "inherit", cursor: isLoading ? "not-allowed" : "pointer",
                              border: "1px solid #2ea043", background: "transparent", color: "#3fb950",
                              borderRadius: "4px", display: "flex", alignItems: "center", gap: "5px"
                            }}
                          >
                            {isLoading
                              ? <><span style={{ display: "inline-block", width: "9px", height: "9px", border: "2px solid #3fb950", borderTop: "2px solid transparent", borderRadius: "50%", animation: "spin 0.8s linear infinite" }} />grading...</>
                              : "grade →"}
                          </button>
                        )}
                      </div>
                    </div>

                    {/* Answer input */}
                    <textarea
                      value={formulaSubmissions[f.id] || ""}
                      onChange={e => setFormulaSubmissions(prev => ({ ...prev, [f.id]: e.target.value }))}
                      placeholder="Type your answer here..."
                      style={{ width: "100%", minHeight: "70px", background: "#161b22", border: "none", color: "#79c0ff", fontFamily: "inherit", fontSize: "13px", padding: "10px 14px", resize: "vertical", outline: "none", boxSizing: "border-box", lineHeight: "1.8" }}
                    />

                    {/* Feedback */}
                    {r && (
                      <div style={{ borderTop: "1px solid #21262d", padding: "8px 14px", background: "#0d1117" }}>
                        <div style={{ color: r.score === 100 ? "#3fb950" : "#8b949e", fontSize: "12px", fontStyle: "italic", marginBottom: r.mistakes?.length > 0 ? "6px" : 0 }}>
                          {r.score === 100 ? "✓ " : ""}{r.feedback}
                        </div>
                        {r.mistakes?.map((m, i) => (
                          <div key={i} style={{ display: "flex", gap: "8px", alignItems: "flex-start", marginTop: "4px" }}>
                            <span style={{ fontSize: "10px", color: severityColor(m.severity), border: "1px solid " + severityColor(m.severity), borderRadius: "3px", padding: "1px 5px", whiteSpace: "nowrap", minWidth: "50px", textAlign: "center" }}>{m.severity}</span>
                            <span style={{ color: "#c9d1d9", fontSize: "12px" }}>{m.description}</span>
                          </div>
                        ))}
                        {/* Show reference answer after grading */}
                        <details style={{ marginTop: "8px" }}>
                          <summary style={{ color: "#484f58", fontSize: "11px", cursor: "pointer" }}>show reference</summary>
                          <pre style={{ margin: "6px 0 0", padding: "8px 10px", background: "#0d1117", border: "1px solid #21262d", borderRadius: "4px", color: "#3fb950", fontSize: "12px", lineHeight: "1.7", whiteSpace: "pre-wrap" }}>{f.answer}</pre>
                        </details>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Reference tab */}
        {activeTab === "reference" && (
          <div style={{ padding: "20px 24px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "14px" }}>
              <div style={{ fontWeight: "700", fontSize: "17px", color: "#e6edf3" }}>Reference</div>
              <div style={{ display: "flex", gap: "5px" }}>
                <button onClick={() => setLang("cpp")}    style={langBtnStyle("cpp")}>C++</button>
                <button onClick={() => setLang("python")} style={langBtnStyle("python")}>Python</button>
                <button onClick={() => setLang("java")}   style={langBtnStyle("java")}>Java</button>
              </div>
            </div>
            <div style={{ display: "flex", gap: "5px", flexWrap: "wrap", marginBottom: "14px" }}>
              {["All", ...CATEGORIES].map(cat => (
                <button key={cat} onClick={() => setRefCategory(cat)} style={{
                  padding: "3px 10px", borderRadius: "20px", fontSize: "11px", fontFamily: "inherit", cursor: "pointer",
                  border: "1px solid " + (refCategory === cat ? "#388bfd" : "#30363d"),
                  background: refCategory === cat ? "#1f3a5f" : "transparent",
                  color: refCategory === cat ? "#58a6ff" : "#8b949e",
                }}>{cat}</button>
              ))}
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "5px" }}>
              {(refCategory === "All" ? TEMPLATES : TEMPLATES.filter(t => t.category === refCategory)).map(t => (
                <div key={t.id} style={{ background: "#161b22", border: "1px solid #30363d", borderRadius: "8px", overflow: "hidden" }}>
                  <div onClick={() => setExpandedRef(expandedRef === t.id ? null : t.id)} style={{ padding: "9px 12px", display: "flex", justifyContent: "space-between", alignItems: "center", cursor: "pointer" }}>
                    <div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
                      <span style={{ fontSize: "10px", background: "#1f3a5f", color: "#58a6ff", border: "1px solid #388bfd", borderRadius: "3px", padding: "1px 6px" }}>{t.category}</span>
                      <span style={{ color: "#e6edf3", fontSize: "12px" }}>{t.name}</span>
                    </div>
                    <span style={{ color: "#484f58", fontSize: "11px" }}>{expandedRef === t.id ? "▲" : "▼"}</span>
                  </div>
                  {expandedRef === t.id && (
                    <pre style={{ margin: 0, padding: "10px 12px", borderTop: "1px solid #21262d", background: "#0d1117", color: "#79c0ff", fontSize: "12px", overflowX: "auto", lineHeight: "1.7" }}>{t[lang]}</pre>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Scores tab */}
        {activeTab === "scores" && (
          <div style={{ padding: "20px 24px" }}>
            <div style={{ fontWeight: "700", fontSize: "17px", color: "#e6edf3", marginBottom: "14px" }}>Score History</div>
            {storageLoading ? (
              <div style={{ color: "#484f58", textAlign: "center", padding: "40px" }}>Loading...</div>
            ) : scores.length === 0 ? (
              <div style={{ color: "#484f58", textAlign: "center", padding: "60px" }}>
                <div style={{ fontSize: "28px", marginBottom: "10px" }}>📊</div>
                <div>No sessions yet. Complete a practice session to see scores here.</div>
              </div>
            ) : (
              <>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: "10px", marginBottom: "18px" }}>
                  {[
                    { label: "Sessions", value: scores.length },
                    { label: "Avg Score", value: avgScore + "/100" },
                    { label: "Best Score", value: Math.max(...scores.map(s => s.overall_score)) + "/100" }
                  ].map(stat => (
                    <div key={stat.label} style={{ background: "#161b22", border: "1px solid #30363d", borderRadius: "8px", padding: "12px 16px" }}>
                      <div style={{ color: "#484f58", fontSize: "10px", marginBottom: "4px" }}>{stat.label}</div>
                      <div style={{ fontSize: "20px", fontWeight: "700", color: "#58a6ff" }}>{stat.value}</div>
                    </div>
                  ))}
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: "5px" }}>
                  {scores.map((s, i) => (
                    <div key={s.timestamp} style={{ background: "#161b22", border: "1px solid #30363d", borderRadius: "8px", padding: "10px 14px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
                        <div style={{ color: "#484f58", fontSize: "11px", minWidth: "82px" }}>#{scores.length - i} · {s.date}</div>
                        {s.lang && <span style={{ fontSize: "10px", background: (langColors[s.lang] || langColors.cpp).bg, color: (langColors[s.lang] || langColors.cpp).text, border: "1px solid " + (langColors[s.lang] || langColors.cpp).border, borderRadius: "3px", padding: "1px 5px" }}>{s.lang === "cpp" ? "C++" : s.lang === "python" ? "Python" : "Java"}</span>}
                        {s.category && <span style={{ fontSize: "10px", color: "#8b949e" }}>{s.category}</span>}
                        <div style={{ display: "flex", gap: "3px" }}>
                          {s.weak_areas?.slice(0, 2).map(a => <span key={a} style={{ background: "#2d1a1a", border: "1px solid #6e2020", borderRadius: "3px", padding: "1px 5px", fontSize: "10px", color: "#f85149" }}>{a}</span>)}
                        </div>
                      </div>
                      <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                        <span style={{ color: "#484f58", fontSize: "10px" }}>{s.templates_attempted} templates</span>
                        <span style={{ fontSize: "17px", fontWeight: "700", color: scoreColor(s.overall_score), minWidth: "42px", textAlign: "right" }}>{s.overall_score}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </>
            )}
          </div>
        )}
      </div>

      {/* Sticky submit bar */}
      {isTopicTab && (
        <div style={{ position: "fixed", bottom: 0, left: "190px", right: 0, background: "#161b22", borderTop: "1px solid #30363d", padding: "10px 24px", display: "flex", justifyContent: "space-between", alignItems: "center", zIndex: 100 }}>
          <span style={{ color: "#484f58", fontSize: "11px" }}>{filledCount} / {catTemplates.length} filled</span>
          <button onClick={handleSubmit} disabled={loading || filledCount === 0} style={{
            padding: "7px 18px",
            background: loading ? "#1f3a5f" : (lang === "python" ? "#3b1f6e" : lang === "java" ? "#7c2d12" : "#238636"),
            border: "1px solid " + (loading ? "#388bfd" : langColors[lang].border),
            borderRadius: "6px", color: loading ? "#58a6ff" : "#fff",
            cursor: loading ? "not-allowed" : "pointer", fontFamily: "inherit",
            fontSize: "13px", fontWeight: "600", display: "flex", alignItems: "center", gap: "8px"
          }}>
            {loading
              ? <><span style={{ display: "inline-block", width: "11px", height: "11px", border: "2px solid #388bfd", borderTop: "2px solid transparent", borderRadius: "50%", animation: "spin 0.8s linear infinite" }} />Grading...</>
              : "Grade " + activeTab + " \u2192"}
          </button>
        </div>
      )}

      <style>{`
        @keyframes spin { to { transform: rotate(360deg); } }
        textarea:focus { border-color: #388bfd !important; }
        textarea::placeholder { color: #3a3f47; }
        ::-webkit-scrollbar { width: 5px; height: 5px; }
        ::-webkit-scrollbar-track { background: #0d1117; }
        ::-webkit-scrollbar-thumb { background: #30363d; border-radius: 3px; }
      `}</style>
    </div>
  );
}