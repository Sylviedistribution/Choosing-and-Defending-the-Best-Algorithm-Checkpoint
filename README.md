# 📦 Delivery Task Scheduling – Algorithm Optimization
## 📌 Project Overview

This project aims to analyze, compare, and implement two different approaches to solve a task scheduling optimization problem in a real-time backend system for a delivery platform.

The system receives a high volume of delivery tasks, each defined by a start time and an end time. The goal is to select the maximum number of non-overlapping tasks that a single delivery agent can perform.

Two strategies are evaluated:

Brute Force Algorithm – explores all possible combinations.

Greedy Algorithm – selects tasks based on earliest finishing time.

The objective is to determine the most efficient and practical approach for production environments handling thousands of tasks per second.

## 🎯 Problem Definition

Given a list of delivery tasks:
``` js 
const tasks = [
  { start: 1, end: 3 },
  { start: 2, end: 5 },
  { start: 4, end: 6 },
  { start: 6, end: 7 },
  { start: 5, end: 9 },
  { start: 8, end: 10 }
];
```

Determine the maximum number of non-overlapping tasks that can be executed sequentially.

Expected Output:
4

## 🛠 Implemented Algorithms

### 1️⃣ Brute Force Approach

-Explores all possible combinations of tasks.

-Guarantees optimal results.

-Time Complexity: O(2^n)

-Not scalable beyond small datasets.

### 2️⃣ Greedy Approach (Optimal Strategy)

-Sorts tasks by earliest finishing time.

-Iteratively selects compatible tasks.

-Time Complexity: O(n log n)

-Highly efficient and suitable for real-time systems.

## ⚙️ Installation & Execution
Requirements

Node.js ≥ 14

Run the Project
node index.js

## 📊 Performance Benchmark

A performance test was executed using 10,000 randomly generated tasks.

Algorithm	Execution Time
Brute Force	Not feasible (> several years)
Greedy	~2–15 ms

## 📈 Complexity Analysis

### Metric Brute Force	
Time Complexity:    O(2^n)	
Memory Usage:   Very high	
Scalability:	❌ No
Maintainability:	Moderate	
Production Ready:	❌ No	


### Metric Greedy
Time Complexity:    O(n log n)
Memory Usage:	Very low
Scalability:	✅ Yes
Maintainability:	High
Production Ready:	✅ Yes

## 🧪 Edge Case Testing

The algorithms were tested against the following edge cases:

All tasks overlap → Result: 1

No tasks overlap → Result: n

Tasks with identical start or end times → Correct behavior

The greedy algorithm consistently produces correct and stable results.

## 🏆 Recommendation

For a real-time delivery platform backend, the greedy algorithm is the only viable choice.

Why Greedy?

Handles massive data streams efficiently

Extremely fast and memory-efficient

Simple and clean implementation

Proven optimal solution for interval scheduling problems

When Brute Force Still Makes Sense?

Educational purposes

Validation & testing of algorithm correctness

Very small datasets (< 20 tasks)

## 📁 Project Structure
```js .
├── index.js
├── README.md
```
## 🚀 Conclusion

The greedy algorithm is clearly superior for real-world, high-performance backend systems.
It ensures maximum throughput, low latency, and predictable scalability, which are critical requirements for delivery platforms.