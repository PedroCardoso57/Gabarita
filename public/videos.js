// Aulas selecionadas por unidade. Os detalhes de algumas habilidades usam aulas mais específicas.
const videoaulas = [
 ['Calor sensível', 'https://www.youtube.com/watch?v=hsjynlSYQI4'],
 ['Condução, convecção e irradiação', 'https://www.youtube.com/watch?v=AykX_ZNIbcE'],
 ['Calor latente e curva de aquecimento', 'https://www.youtube.com/watch?v=0nXHiEYtNv4'],
 ['Transformações gasosas', 'https://www.youtube.com/watch?v=TvWWpVZj8Kc'],
 ['Primeira e segunda leis da Termodinâmica', 'https://www.youtube.com/watch?v=54d43zfZDto'],
 ['Período, frequência e velocidade das ondas', 'https://www.youtube.com/watch?v=ZtjYjgK_HTs'],
 ['NOX, oxirredução e balanceamento', 'https://www.youtube.com/watch?v=CHFwnaBHt04'],
 ['Pilhas e eletrólise', 'https://www.youtube.com/watch?v=qh7_pJ123C0'],
 ['Reações endotérmicas, exotérmicas e entalpia', 'https://www.youtube.com/watch?v=l9ggP6V0fpE'],
 ['Velocidade média das reações', 'https://www.youtube.com/watch?v=Z3r7w6t05V8'],
 ['Equilíbrio químico e tabela de concentrações', 'https://www.youtube.com/watch?v=ljMrOYQZnuE'],
 ['Hibridização do carbono e ligações sigma e pi', 'https://www.youtube.com/watch?v=8iI1dlxMgX0'],
 ['Classificação de cadeias carbônicas', 'https://www.youtube.com/watch?v=Wyn7a8x5Lxk'],
 ['Hidrocarbonetos e nomenclatura', 'https://www.youtube.com/watch?v=UUk-NzcNxNE'],
 ['Funções orgânicas', 'https://www.youtube.com/watch?v=ibYJU7qvGQg'],
 ['Funções orgânicas', 'https://www.youtube.com/watch?v=ibYJU7qvGQg'],
 ['Reações orgânicas', 'https://www.youtube.com/watch?v=Oeop4pLKj4A']
];

const videoaulasEspecificas = {
 '1/Potência térmica': ['Trocas de calor e potência térmica', 'https://www.youtube.com/watch?v=-IXULVcKIcs'],
 '1/Trocas de calor': ['Trocas de calor e potência térmica', 'https://www.youtube.com/watch?v=-IXULVcKIcs'],
 '3/Clapeyron': ['Equação de Clapeyron', 'https://www.youtube.com/watch?v=X41P2hQgQDA'],
 '3/Isotérmica': ['Transformação isotérmica', 'https://www.youtube.com/watch?v=Y10frDPByrM'],
 '3/Isobárica': ['Transformação isobárica', 'https://www.youtube.com/watch?v=UQeB3KeG1bA'],
 '3/Isocórica': ['Transformação isovolumétrica', 'https://www.youtube.com/watch?v=JQ-WMkcQKvs'],
 '3/Adiabática': ['Primeira e segunda leis da Termodinâmica', 'https://www.youtube.com/watch?v=54d43zfZDto'],
 '4/Segunda lei': ['Segunda lei e máquinas térmicas', 'https://www.youtube.com/watch?v=r_DyVvVJlO8'],
 '5/Ondas estacionárias': ['Ondas estacionárias em cordas', 'https://www.youtube.com/watch?v=u_TXvEnOcSQ'],
 '8/Lei de Hess': ['Lei de Hess', 'https://pt.khanacademy.org/science/quimica-ensino-medio/x57f96b935ba57f4b%3Atermoquimica/x57f96b935ba57f4b%3Alei-de-hess/v/hess-s-law-intro'],
 '9/Lei de velocidade': ['Lei da velocidade e ordem de reação', 'https://www.youtube.com/watch?v=HCsmoslIw_E'],
 '9/Ordem': ['Lei da velocidade e ordem de reação', 'https://www.youtube.com/watch?v=HCsmoslIw_E'],
 '16/Esterificação': ['Esterificação e ésteres', 'https://www.youtube.com/watch?v=yMx5Zn3ZJbc'],
 '16/Oxidação de álcool': ['Oxidação de álcoois', 'https://www.youtube.com/watch?v=HXcnn8ayy3o']
};

function videoDaQuestao(question, fallbackId) {
 const id = Number.isInteger(question.id) ? question.id : fallbackId;
 return videoaulasEspecificas[id + '/' + question.skill] || videoaulas[id] || null;
}

function linkDeVideo(question, fallbackId) {
 const video = videoDaQuestao(question, fallbackId);
 if (!video) return '';
 return '<aside class="video-ajuda"><span>Ficou com dúvida?</span><a href="' + esc(video[1]) + '" target="_blank" rel="noopener noreferrer">Assistir à videoaula: ' + esc(video[0]) + '</a><small>Abre em outra aba.</small></aside>';
}
