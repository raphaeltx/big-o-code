class TrieNode {
  children: Map<string, TrieNode> = new Map();
  isEndOfWord: boolean = false;
}

class Trie {
  root = new TrieNode();

  public insert(word: string) {
    let node = this.root;
    for (const char of word.toLowerCase()) {
      if (!node.children.has(char)) {
        node.children.set(char, new TrieNode());
      }
      node = node.children.get(char)!;
    }

    node.isEndOfWord = true;
  }

  public searchPrefix(prefix: string): string[] {
    let node = this.root;
    for (const char of prefix.toLowerCase()) {
      if (!node.children.has(char)) return [];
      node = node.children.get(char)!;
    }

    const results: string[] = [];
    this.collectWords(node, prefix, results);

    return results.slice(0, 10);
  }

  private collectWords(node: TrieNode, prefix: string, results: string[]) {
    if (node.isEndOfWord) results.push(prefix);

    for (const [char, childNode] of node.children) {
      this.collectWords(childNode, prefix + char, results);
    }
  }
}

class WordCompletionService {
  private words: string[] = [];
  private trie: Trie = new Trie();

  public async loadWords() {
    const response = await fetch("/words.txt");
    const text = await response.text();
    this.words = text.split("\n").map((word) => word.trim());
    this.words.forEach((word) => this.trie.insert(word));
  }

  public filterWords(query: string): string[] {
    return this.trie.searchPrefix(query);
  }
}
export default new WordCompletionService();
