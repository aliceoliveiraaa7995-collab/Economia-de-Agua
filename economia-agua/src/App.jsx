import { useState } from 'react';
import './App.css';

function App() {
    const [moradores, setMoradores] = useState('');
    const [banhosDia, setBanhosDia] = useState('');
    const [tempoAtual, setTempoAtual] = useState('');
    const [tempoNovo, setTempoNovo] = useState('');
    const [vazao, setVazao] = useState('');

    const [resultado, setResultado] = useState(null);
    const [erro, setErro] = useState('');

    // Função que calcula o consumo e a economia gerada
    const calcularEconomia = () => {
        const morNum = parseInt(moradores);
        const banhosNum = parseInt(banhosDia);
        const tempoAtualNum = parseFloat(tempoAtual);
        const tempoNovoNum = parseFloat(tempoNovo);
        const vazaoNum = parseFloat(vazao);

        if (isNaN(morNum) || isNaN(banhosNum) || isNaN(tempoAtualNum) || isNaN(tempoNovoNum) || isNaN(vazaoNum)) {
            setErro('Por favor, preencha todos os campos.');
            setResultado(null);
            return;
        }

        if (morNum <= 0 || banhosNum <= 0 || tempoAtualNum <= 0 || tempoNovoNum <= 0 || vazaoNum <= 0) {
            setErro('Os valores devem ser maiores que zero!');
            setResultado(null);
            return;
        }

        if (tempoNovoNum > tempoAtualNum) {
            setErro('O novo tempo não pode ser maior que o tempo atual!');
            setResultado(null);
            return;
        }

        const banhosTotaisDia = morNum * banhosNum;
        const consumoAtualDiario = banhosTotaisDia * tempoAtualNum * vazaoNum;
        const consumoNovoDiario = banhosTotaisDia * tempoNovoNum * vazaoNum;

        const economiaDiaria = consumoAtualDiario - consumoNovoDiario;
        const economiaMensal = economiaDiaria * 30;

        setResultado({
            atual: consumoAtualDiario.toFixed(1),
            planejado: consumoNovoDiario.toFixed(1),
            diario: economiaDiaria.toFixed(1),
            mensal: economiaMensal.toFixed(1)
        });

        setErro('');
    };

    return (
        <div className="card-formulario">
            <h2>ECONOMIA DE ÁGUA</h2>

            <input type="text" placeholder="Quantidade de moradores" value={moradores} onChange={(e) => setMoradores(e.target.value)} />
            <input type="text" placeholder="Banhos por pessoa/dia" value={banhosDia} onChange={(e) => setBanhosDia(e.target.value)} />
            <input type="text" placeholder="Tempo atual do banho (minutos)" value={tempoAtual} onChange={(e) => setTempoAtual(e.target.value)} />
            <input type="text" placeholder="Novo tempo planejado (minutos)" value={tempoNovo} onChange={(e) => setTempoNovo(e.target.value)} />
            <input type="text" placeholder="Vazão do chuveiro (litros/min)" value={vazao} onChange={(e) => setVazao(e.target.value)} />

            <button onClick={calcularEconomia}>Simular Economia</button>

            {erro && <p style={{ color: '#dc2626', margin: 0, fontSize: '0.9rem', textAlign: 'center' }}>{erro}</p>}

            {resultado && (
                <div className="Resultado">
                    <p>Consumo Atual: {resultado.atual} L/dia</p>
                    <p>Consumo Planejado: {resultado.planejado} L/dia</p>
                    <p>Economia Diária: {resultado.diario} Litros</p>
                    <p>Economia Mensal (30 dias): {resultado.mensal} Litros</p>
                    <small style={{ color: '#16a34a', marginTop: '5px', fontWeight: 'bold' }}>
                        🌱 Pequenas mudanças no hábito causam um grande impacto no planeta!
                    </small>
                </div>
            )}
        </div>
    );
}

export default App;