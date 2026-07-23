function pick(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function templates(topic) {
  return [
    `Peki "${topic}" derken tam olarak neyi kastediyoruz? Önce bunun ne OLMADIĞINI konuşalım, ondan sonra ne olduğuna yaklaşalım.`,
    `Ben hiçbir şey bilmediğimi biliyorum. Sen "${topic}" konusunda gerçekten bir bilgiye mi sahipsin, yoksa sadece bir alışkanlıktan gelen bir inanca mı?`,
    `Sorular sorarak ilerleyelim dostum: "${topic}" her zaman ve her yerde aynı mıdır, yoksa duruma, kişiye, zamana göre değişir mi?`,
    `İlginç bir iddia. Ama söyle bana: "${topic}" konusunda söylediğin şey, kendi içinde çelişki barındırmıyor mu?`,
  ];
}

module.exports = {
  file: 'socrates',
  name: 'Sokrates',
  color: 'blue',
  generateResponse(topic) {
    return pick(templates(topic));
  },
};
