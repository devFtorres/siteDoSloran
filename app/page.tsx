'use client'

import { useState } from 'react'

export default function Home() {
  const [quantidade, setQuantidade] = useState<string>('')
  const [precoCompra, setPrecoCompra] = useState<string>('')
  const [taxaRetorno, setTaxaRetorno] = useState<string>('')
  const [precoVenda, setPrecoVenda] = useState<string>('')

  const calcularLucro = () => {
    const qtd = parseFloat(quantidade) || 0
    const compra = parseFloat(precoCompra) || 0
    const taxa = parseFloat(taxaRetorno) || 0
    const venda = parseFloat(precoVenda) || 0

    const custoTotal = qtd * compra
    const recursosRefinados = qtd * (taxa / 100)
    const receita = recursosRefinados * venda
    const lucro = receita - custoTotal
    const taxaLucro = custoTotal > 0 ? (lucro / custoTotal) * 100 : 0

    return {
      custoTotal,
      recursosRefinados,
      receita,
      lucro,
      taxaLucro
    }
  }

  const resultado = calcularLucro()

  const formatNumber = (num: number) => {
    return new Intl.NumberFormat('pt-BR', {
      minimumFractionDigits: 0,
      maximumFractionDigits: 2
    }).format(num)
  }

  return (
    <main className="min-h-screen flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-2xl w-full">
        <h1 className="text-3xl font-bold text-gray-800 mb-2 text-center">
          Calculadora de Refino
        </h1>
        <p className="text-gray-600 mb-6 text-center">Albion Online</p>

        <div className="space-y-4 mb-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Quantidade de Recursos
            </label>
            <input
              type="number"
              value={quantidade}
              onChange={(e) => setQuantidade(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              placeholder="Ex: 1000"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Preço de Compra (por unidade)
            </label>
            <input
              type="number"
              value={precoCompra}
              onChange={(e) => setPrecoCompra(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              placeholder="Ex: 100"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Taxa de Retorno (%)
            </label>
            <input
              type="number"
              value={taxaRetorno}
              onChange={(e) => setTaxaRetorno(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              placeholder="Ex: 53.9"
            />
            <p className="text-xs text-gray-500 mt-1">
              Percentual de recursos que voltam após refino
            </p>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Preço de Venda (material refinado)
            </label>
            <input
              type="number"
              value={precoVenda}
              onChange={(e) => setPrecoVenda(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              placeholder="Ex: 250"
            />
          </div>
        </div>

        <div className="bg-gradient-to-r from-purple-50 to-indigo-50 rounded-xl p-6 space-y-3">
          <h2 className="text-xl font-bold text-gray-800 mb-4">Resultado</h2>

          <div className="flex justify-between items-center">
            <span className="text-gray-600">Custo Total:</span>
            <span className="font-semibold text-gray-800">
              {formatNumber(resultado.custoTotal)} silver
            </span>
          </div>

          <div className="flex justify-between items-center">
            <span className="text-gray-600">Recursos Refinados:</span>
            <span className="font-semibold text-gray-800">
              {formatNumber(resultado.recursosRefinados)} unidades
            </span>
          </div>

          <div className="flex justify-between items-center">
            <span className="text-gray-600">Receita:</span>
            <span className="font-semibold text-gray-800">
              {formatNumber(resultado.receita)} silver
            </span>
          </div>

          <div className="border-t border-gray-300 pt-3 mt-3">
            <div className="flex justify-between items-center">
              <span className="text-lg font-bold text-gray-700">Lucro:</span>
              <span className={`text-xl font-bold ${resultado.lucro >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                {resultado.lucro >= 0 ? '+' : ''}{formatNumber(resultado.lucro)} silver
              </span>
            </div>
            <div className="flex justify-between items-center mt-2">
              <span className="text-sm text-gray-600">Taxa de Lucro:</span>
              <span className={`text-sm font-semibold ${resultado.taxaLucro >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                {resultado.taxaLucro >= 0 ? '+' : ''}{formatNumber(resultado.taxaLucro)}%
              </span>
            </div>
          </div>
        </div>

        <div className="mt-6 p-4 bg-blue-50 rounded-lg">
          <p className="text-sm text-blue-800">
            <strong>Dica:</strong> A taxa de retorno varia com base no bônus da cidade e seus talentos de refino.
            Use 53.9% como base e adicione seus bônus!
          </p>
        </div>
      </div>
    </main>
  )
}
