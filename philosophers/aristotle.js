function pick(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function templates(topic) {
  return [
    `"${topic}" konusunu anlamak için önce onu sınıflandırmalıyız. Her şeyin bir nedeni, bir amacı vardır; bu kavramın da bir amacı olmalı.`,
    `Bence aşırılıklardan kaçınmalıyız. "${topic}" konusunda da doğru olan, iki uç arasındaki "altın orta"dır.`,
    `Gözlem ve deneyim bize yol gösterir. "${topic}" hakkında soyut spekülasyon yerine, dünyada gördüklerimize bakalım.`,
    `Her şeyin bir "nihai amacı" (telos) vardır. "${topic}" kavramının nihai amacı nedir, önce onu tanımlayalım.`,
  ];
}

module.exports = {
  file: 'aristotle',
  name: 'Aristoteles',
  color: 'green',
  generateResponse(topic) {
    return pick(templates(topic));
  },
};
