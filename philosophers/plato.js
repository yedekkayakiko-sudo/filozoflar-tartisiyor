function pick(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function templates(topic) {
  return [
    `Gördüğümüz "${topic}" örnekleri sadece gölgeler. Asıl, mükemmel ve değişmez "${topic}" İdeası, duyularla algılanamayan bir dünyada var olur.`,
    `Mağara alegorimi hatırla: Çoğu insan gerçeği değil, duvara yansıyan gölgeleri görür. "${topic}" hakkındaki genel kanı da böyle bir gölge olabilir.`,
    `Ruhumuzun akılcı kısmı, "${topic}" gibi kavramların gerçek özüne, ancak felsefi düşünceyle ulaşabilir.`,
    `Adil bir toplumda "${topic}" nasıl işler diye düşünelim; çünkü bireysel erdem ile toplumsal düzen birbirinden ayrılamaz.`,
  ];
}

module.exports = {
  file: 'plato',
  name: 'Platon',
  color: 'magenta',
  generateResponse(topic) {
    return pick(templates(topic));
  },
};
