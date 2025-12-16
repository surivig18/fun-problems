

console.log(levenshtein("type", "types"))
console.log(levenshtein("algorithm", "logarithm"))
console.log(levenshtein("Constantinople", "Constantinoples"))
console.log(levenshtein("pharmaceutical", "pharmacology"))
console.log(levenshtein("antidisestablishmentarianism", "disestablishmentarianism"))
console.log(levenshtein("incomprehensibilities", "responsibilities"))
console.log(levenshtein("internationalization", "internalization"))
const start = performance.now();
console.log(levenshtein("supercalifragilisticexpialidocious", "supercalifragilisticexpialidociously"))
const end = performance.now();
console.log(`Time taken: ${(end - start).toFixed(2)}ms`);

function levenshtein(a: string, b: string): number {
    const memo: number[][] = Array(a.length).fill(null).map(() => Array(b.length).fill(-1)); 
    return recurrenceRelation(a, b, a.length - 1, b.length - 1, memo)
}
function recurrenceRelation(word1:string, word2:string, i:number, j:number, memo: number[][]):number{
    if(i < 0) return j + 1;  
    if(j < 0) return i + 1;  
    if(memo[i][j] !== -1) return memo[i][j];

    var result = -1
    if(word1.charAt(i) == word2.charAt(j)){
        result =  recurrenceRelation(word1, word2, i - 1, j - 1, memo)
    }
    else{
        const insertOperation = recurrenceRelation(word1, word2, i, j - 1, memo)
        const deleteOperation = recurrenceRelation(word1, word2, i - 1, j, memo)
        const replaceOperation = recurrenceRelation(word1,word2, i - 1, j - 1, memo) + 1
        result = 1 + Math.min(insertOperation,deleteOperation,replaceOperation)
    }
    memo[i][j] = result;
    return result;
}