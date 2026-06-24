class HashTable {

    constructor(size) {
        this.size = size;

        this.buckets = [];

        for (let i = 0; i < size; i++) {
            this.buckets[i] = [];
        }
    }

    hash(key) {

        let total = 0;

        for (let i = 0; i < key.length; i++) {
            total += key.charCodeAt(i);
        }

        return total % this.size;
    }

    set(key, value) {

        const index = this.hash(key);

        const bucket = this.buckets[index];

        for (let i = 0; i < bucket.length; i++) {

            if (bucket[i][0] === key) {
                bucket[i][1] = value;
                return;
            }
        }

        bucket.push([key, value]);
    }

    get(key) {

        const index = this.hash(key);

        const bucket = this.buckets[index];

        for (let i = 0; i < bucket.length; i++) {

            if (bucket[i][0] === key) {
                return bucket[i][1];
            }
        }

        return null;
    }

    remove(key) {

        const index = this.hash(key);

        const bucket = this.buckets[index];

        for (let i = 0; i < bucket.length; i++) {

            if (bucket[i][0] === key) {

                bucket.splice(i, 1);

                return true;
            }
        }

        return false;
    }

    display() {

        console.log("\nHash Table:");

        for (let i = 0; i < this.buckets.length; i++) {

            console.log(`Bucket ${i}:`);

            if (this.buckets[i].length === 0) {
                console.log("  Empty");
            }
            else {

                for (let j = 0; j < this.buckets[i].length; j++) {

                    console.log(
                        `  ${this.buckets[i][j][0]} => ${this.buckets[i][j][1]}`
                    );
                }
            }
        }
    }
}

const table = new HashTable(10);

table.set("cat", "animal");
table.set("dog", "animal");
table.set("apple", "fruit");
table.set("car", "vehicle");

console.log(table.get("cat"));
console.log(table.get("apple"));

table.remove("dog");

table.display();