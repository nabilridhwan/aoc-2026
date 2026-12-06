/**
 * Gives a cartesian product of arr and size recursively.
 * A union of cartesian product from 1 to n
 * @param array
 * @param n
 */
export default function cumulativeCartesianProduct<T>(array: Array<T>, n: number): T[][] {
    if (n <= 1) {
        return array.map(a => [a])
    }

    const a: T[][] = cumulativeCartesianProduct(array, n - 1)

    const newArr: T[][] = [];
    // The reason for the skipIndex is because the function already concats sequences from n=1 and n=2
    // When n=3, it loops through the whole n=1 and n=2 array.
    // So we skip the index by using geometric summation series formula to find what is the index when n=3
    const skipIndex = (array.length * (1 - array.length ** (n - 2))) / (1 - array.length)
    for (let i = 0; i < array.length; i++) {
        for (let j = skipIndex; j < a.length; j++) {
            const firstElem = array[i]!
            const secondElem = a[j]!
            const p = [firstElem, secondElem].flat()
            newArr.push(p as T[])
        }
    }
    return a.concat(newArr)
}
