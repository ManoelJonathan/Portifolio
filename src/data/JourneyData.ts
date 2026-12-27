import Etec_Image from "@/assets/Etec_Image.jpg";
import Fatec_Image from "@/assets/Fatec.jpg";
import Bystend from "@/assets/Bystend.png";
import type { Journey } from "@/types/index";

export const JourneyData: Journey[] = [
  {
    id: "etec",
    title: "Técnico em Desenvolvimento de Sistemas",
    description: `O curso ADS da Etec faz parte do programa AMS (Articulação Médio
              Superior). Durante os três anos adquiri conhecimentos base para
              tecnologia, tanto da programação com lógica e análise com os
              diagramas UML básicos (Caso de Uso, Classes e Atividades).`,
    dateStart: 2022,
    dateEnd: 2024,
    periodLabel: "2022 – 2024",
    period: "2022 – 2024",
    institution: "Etec de Heliópolis",
    image: Etec_Image,
    activity: [
      "Desenvolvimento de projetos práticos em equipe (Fábrica de software)",
      "Aprendizado de linguagens como Java e JavaScript",
      "Introdução a bancos de dados relacionais e SQL",
      "Fundamentos de redes de computadores e segurança da informação",
      "Projeto de conclusão: Rede Social para atletas",
    ],
  },
  {
    id: "fatec",
    title: "Tecnólogo em Análise e Desenvolvimento de Sistemas",
    description: `  O curso ADS da Fatec é um curso superior de continuação dos estudos
              iniciados na Etec. Durante o curso, estou aprofundando meus
              conhecimentos em programação, desenvolvimento de software e
              tecnologias emergentes, preparando-me para enfrentar os desafios do
              mercado de trabalho na área de TI.`,
    dateStart: 2025,
    dateEnd: 2026,
    periodLabel: "2025 – 2026 · Cursando",
    period: "Cursando: 2025 – 2026",
    institution: "Fatec Ipiranga",
    image: Fatec_Image,
    activity: [
      "Desenvolvimento de projetos práticos em equipe (Projeto Integrador)",
      "Aprendizado de estruturas de dados junto a linguagens como Java e Python",
      "Avançando em bancos de dados relacionais SQL e introdução a não relacional",
      "Engenharia de Software",
      "Projeto Integrador: continuação do projeto de conclusão da Etec",
    ],
  },
  {
    id: "bystend",
    title: "Estágio em TI",
    description: `Estágio em TI na Bystend, onde adquiri experiência prática em desenvolvimento de software.
     Participei de processos de testes, atuando como QA e auxiliando na elaboração de casos de teste e documentação.
      Também liderei um desafio de ETL de uma base de dados para CRM, desenvolvendo habilidades em análise de dados com ferramentas como Excel e IA.
       Além disso, contribuí para a criação de documentações técnicas, como MER, DER, dicionário de dados, diagramas UML e documentos de requisitos.`,
    dateStart: 2026,
    dateEnd: 2026,
    periodLabel: "2026",
    period: "2026",
    institution: "Bystend",
    image: Bystend,
    activity: [
      "Elaborar casos de teste e documentação para processos de QA",
      "Desenvolver habilidades em análise de dados com ferramentas como Excel e IA",
      "Criar documentações técnicas",
      "Liderar um desafio de ETL de uma base de dados para CRM",
      "Participar de reuniões de planejamento e acompanhamento de projetos",
    ],
  },
];
