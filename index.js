// Force brute
function maxTasksBruteForce(tasks) {
    function isCompatible(selected, task) {
        for (let t of selected) {
            if (!(task.end <= t.start || task.start >= t.end)) {
                return false;
            }
        }
        return true;
    }

    function backtrack(index, selected) {
        if (index === tasks.length) return selected.length;

        // On inclut la tâche actuelle si compatible
        let include = 0;
        if (isCompatible(selected, tasks[index])) {
            include = backtrack(index + 1, [...selected, tasks[index]]);
        }

        // On ignore la tâche actuelle
        let exclude = backtrack(index + 1, selected);

        return Math.max(include, exclude);
    }

    return backtrack(0, []);
}

// Test
const tasks = [
  { start: 1, end: 3 },
  { start: 2, end: 5 },
  { start: 4, end: 6 },
  { start: 6, end: 7 },
  { start: 5, end: 9 },
  { start: 8, end: 10 }
];

console.log("Force brute:", maxTasksBruteForce(tasks)); // Devrait donner 4

// Glouton
function maxTasksGreedy(tasks) {
    // Trier par fin croissante
    const sortedTasks = tasks.slice().sort((a, b) => a.end - b.end);
    let count = 0;
    let lastEnd = -Infinity;

    for (let task of sortedTasks) {
        if (task.start >= lastEnd) {
            count++;
            lastEnd = task.end;
        }
    }

    return count;
}

console.log("Glouton:", maxTasksGreedy(tasks)); // Devrait donner 4


function generateRandomTasks(n) {
    let arr = [];
    for (let i = 0; i < n; i++) {
        let start = Math.floor(Math.random() * 10000);
        let end = start + Math.floor(Math.random() * 100);
        arr.push({ start, end });
    }
    return arr;
}

const bigTasks = generateRandomTasks(10000);

// Glouton seulement (force brute impossible ici)
console.time("Greedy 10k");
console.log(maxTasksGreedy(bigTasks));
console.timeEnd("Greedy 10k");