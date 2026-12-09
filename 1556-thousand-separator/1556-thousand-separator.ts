function thousandSeparator(n: number): string {
    const num = n.toString();
    const portions:string[] = [];
    for (let i = num.length ; i >= 0 ; i -= 3){
        portions.push(num.slice((i-3 > 0 ? i - 3 : 0),i));
    }
    let res = '';
    for (const part of portions.reverse()){
        res += part + '.';
    }
    if (res.startsWith('.')) res = res.slice(1);
    return res.slice(0,-1);
};