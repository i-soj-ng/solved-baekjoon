function solution(s) {
    var answer = [];
    let map = new Map();
    
    for (let i = 0; i < s.length; i++) {
        if (map.has(s[i]))
            answer.push(i - map.get(s[i]));
        else
            answer.push(-1);
            
        map.set(s[i], i); // 현재 인덱스로 업데이트
    }
    
    return answer;
}