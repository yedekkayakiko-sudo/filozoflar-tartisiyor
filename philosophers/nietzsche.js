function pick(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function templates(topic) {
  return [
    `"${topic}" dediğiniz şey, aslında zayıfların güçlülere karşı icat ettiği bir değer olabilir mi? Herkesin kabul ettiği "gerçekleri" sorgulamadan kabul etmeyin.`,
    `Geleneksel ahlak, "${topic}" konusunda bize hazır cevaplar sunar. Ama ben soruyorum: Bu değerleri kim, hangi güç ilişkisi içinde yarattı?`,
    `Üstinsan (Übermensch), "${topic}" gibi kavramları dışarıdan almaz; kendi değerlerini kendisi yaratır. Sürüden ayrılmaya cesaretin var mı?`,
    `"${topic}" üzerine hüküm vermeden önce sor: Bu, hayatı olumlayan bir güç mü, yoksa hayattan kaçışın bir bahanesi mi?`,
  ];
}

module.exports = {
  file: 'nietzsche',
  name: 'Nietzsche',
  color: 'red',
  generateResponse(topic) {
    return pick(templates(topic));
  },
};
