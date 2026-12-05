const benchmarkData = {
  "Sorted1000": {
    "BST": {
      "height": 1000,
      "insert": 37.21,
      "search": 614.75
    },
    "AVL": {
      "height": 10,
      "insert": 2.0,
      "search": 10.83
    }
  },
  "Sorted3000": {
    "BST": {
      "height": 3000,
      "insert": 312.47,
      "search": 5513.55
    },
    "AVL": {
      "height": 12,
      "insert": 6.13,
      "search": 37.3
    }
  },
  "Sorted5000": {
    "BST": {
      "height": 5000,
      "insert": 833.98,
      "search": 14950.3
    },
    "AVL": {
      "height": 13,
      "insert": 10.34,
      "search": 65.37
    }
  },
  "Random1000": {
    "BST": {
      "height": 22,
      "insert": 1.38,
      "search": 13.8
    },
    "AVL": {
      "height": 12,
      "insert": 1.8,
      "search": 10.97
    }
  },
  "Random3000": {
    "BST": {
      "height": 24,
      "insert": 5.12,
      "search": 49.5
    },
    "AVL": {
      "height": 14,
      "insert": 5.18,
      "search": 37.07
    }
  },
  "Random5000": {
    "BST": {
      "height": 26,
      "insert": 7.69,
      "search": 83.88
    },
    "AVL": {
      "height": 15,
      "insert": 9.28,
      "search": 67.05
    }
  }
};
const byId = id => document.getElementById(id);
function updateBenchmark() {
  const metric = byId('metric').value;
  const record = benchmarkData[byId('order').value + byId('count').value];
  const bst = record.BST[metric], avl = record.AVL[metric];
  const format = value => value.toLocaleString('en-US', {minimumFractionDigits: metric === 'height' ? 0 : 2, maximumFractionDigits: metric === 'height' ? 0 : 2}) + (metric === 'height' ? ' levels' : ' ms');
  byId('bst-value').textContent = format(bst);
  byId('avl-value').textContent = format(avl);
  byId('bst-bar').style.width = `${100 * bst / Math.max(bst,avl)}%`;
  byId('avl-bar').style.width = `${100 * avl / Math.max(bst,avl)}%`;
  const change = 100 * (bst-avl)/bst;
  byId('result').textContent = `${Math.abs(change).toFixed(2)}% ${change >= 0 ? 'reduction' : 'increase'} with AVL. ` + (metric === 'height' ? `BST/AVL height ratio: ${(bst/avl).toFixed(2)}×.` : change >= 0 ? `Measured speedup: ${(bst/avl).toFixed(2)}×.` : `AVL time ratio: ${(avl/bst).toFixed(2)}×.`);
}
for (const id of ['order','count','metric']) byId(id).addEventListener('change',updateBenchmark);
updateBenchmark();
byId('explorer').hidden = false;
