function findPrimes(start, end) {
  const s = Math.max(2, Math.min(start, end));
  const e = Math.max(start, end);
  const primes = [];
  const isPrime = (n) => {
    if (n < 2) return false;
    if (n % 2 === 0) return n === 2;
    if (n % 3 === 0) return n === 3;
    let i = 5, w = 2;
    while (i * i <= n) {
      if (n % i === 0) return false;
      i += w;
      w = 6 - w;
    }
    return true;
  };
  for (let n = s; n <= e; n++) {
    if (isPrime(n)) primes.push(n);
  }
  return primes;
}
console.log(findPrimes(10, 20)); 
module.exports = { findPrimes };
