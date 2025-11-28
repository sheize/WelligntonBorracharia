const produtos = [
  // 🛞 PNEUS DE CARRO – REMOLD
  { id: 1, nome: "185/70/14 (Remold)", preco: 250.00, imagem: "assets/pneus/BP_701.jpg", categoria: "pneu" },
  { id: 2, nome: "175/70/14 (Remold)", preco: 255.00, imagem: "assets/pneus/fast.jpg", categoria: "pneu" },
  { id: 3, nome: "185/65/14 (Remold)", preco: 240.00, imagem: "assets/pneus/BP_701.jpg", categoria: "pneu" },
  { id: 4, nome: "175/65/14 (Remold)", preco: 250.00, imagem: "assets/pneus/fast.jpg", categoria: "pneu" },
  { id: 5, nome: "185/60/14 (Remold)", preco: 230.00, imagem: "assets/pneus/BP_701.jpg", categoria: "pneu" },
  { id: 6, nome: "195/65/15 (Remold)", preco: 230.00, imagem: "assets/pneus/fast.jpg", categoria: "pneu" },
  { id: 7, nome: "195/60/15 (Remold)", preco: 225.00, imagem: "assets/pneus/fast.jpg", categoria: "pneu" },
  { id: 8, nome: "195/55/15 (Remold)", preco: 230.00, imagem: "assets/pneus/viper_01.jpg", categoria: "pneu" },
  { id: 9, nome: "185/65/15 (Remold)", preco: 230.00, imagem: "assets/pneus/titanium.jpg", categoria: "pneu" },
  { id: 10, nome: "185/60/15 (Remold)", preco: 260.00, imagem: "assets/pneus/titanium.jpg", categoria: "pneu" },
  { id: 11, nome: "205/60/15 (Remold)", preco: 310.00, imagem: "assets/pneus/premier_atr_01.jpg", categoria: "pneu" },
  { id: 12, nome: "205/65/15 (Remold)", preco: 240.00, imagem: "assets/pneus/premier_atr_01.jpg", categoria: "pneu" },
  { id: 13, nome: "205/55/16 (Remold)", preco: 270.00, imagem: "assets/pneus/speed.jpg", categoria: "pneu" },

  // 🏍️ PNEUS DE MOTO – TITAN (NOVA, SEM CÂMERA) – LEVORIN
  { id: 14, nome: "Pneu Titan Traseiro ", preco: 210.00, imagem: "assets/pneus/moto/titan_traseiro.png", categoria: "moto", mostrarAPartir: true },
  { id: 15, nome: "Pneu Titan Dianteiro ", preco: 190.00, imagem: "assets/pneus/moto/titan_traseiro.png", categoria: "moto", mostrarAPartir: true },

  // 🛵 PNEUS DE MOTO – BIZ (NOVA, SEM CÂMERA) – LEVORIN
  { id: 16, nome: "Biz Traseiro – Levorin", preco: 160.00, imagem: "assets/pneus/moto/pneu_biz.png", categoria: "moto", mostrarAPartir: true },
  { id: 17, nome: "Biz Dianteiro – Levorin", preco: 150.00, imagem: "assets/pneus/moto/pneu_biz.png", categoria: "moto", mostrarAPartir: true },
];


// Serviços
const servicos = [
  { id: 1, nome: "Conserto de pneu de carro/moto", preco: 30.00, imagem: "assets/serviços/conserto_pneus.webp" },
  { id: 2, nome: " óleo de moto " , preco: 35.00, imagem: "assets/serviços/troca_oleo.png", mostrarAPartir: true },
  { id: 3, nome: " kit relação Vaz (Titan/Biz)", preco: 140.00, imagem: "assets/serviços/relação.png" },
  { id: 4, nome: "Vulcanização lateral de pneu", preco: 90.00, imagem: "assets/serviços/vulcanização.png", mostrarAPartir: true },
  { id: 5, nome: "Socorro carro/moto", preco: 0, imagem: "assets/serviços/socorro.jpeg" }
];