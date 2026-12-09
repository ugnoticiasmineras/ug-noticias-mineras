// pages/proyectos-mineros-san-juan.js
import Head from 'next/head';
import { useState } from 'react';
import AtlasMapa from '../components/AtlasMapa';
import Link from 'next/link';
import Layout from '../components/Layout';
import { proyectos } from '../data/proyectos-mineros-san-juan';

const SITE_URL = 'https://ugnoticiasmineras.com';

const normalizar = (valor) => valor.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
const departamentos = ['Iglesia', 'Calingasta', 'Jáchal', 'Ullum'];
const departamentoDe = (p) => departamentos.find(d => normalizar(p.ubicacion).includes(normalizar(d))) || 'Sin precisar';
const etapaDe = (p) => {
  const e = normalizar(p.estado);
  if (e.startsWith('operacion')) return 'Operación';
  if (e.includes('suspendido')) return 'Suspendido';
  if (e.includes('construccion')) return 'Construcción / preparación';
  if (e.includes('exploracion') && !e.includes('reactivacion')) return 'Exploración';
  if (e.includes('concesion')) return 'Concesión';
  return 'Estudios / evaluación';
};
const minerales = ['Cobre', 'Oro', 'Plata', 'Molibdeno'];
const etapas = [...new Set(proyectos.map(etapaDe))];

const ProyectosSanJuan = () => {
  const [busqueda, setBusqueda] = useState('');
  const [departamento, setDepartamento] = useState('');
  const [mineral, setMineral] = useState('');
  const [etapa, setEtapa] = useState('');
  const [empresa, setEmpresa] = useState('');
  const visibles = proyectos.filter(p =>
    normalizar(Object.values(p).join(' ')).includes(normalizar(busqueda.trim())) &&
    (!departamento || departamentoDe(p) === departamento) &&
    (!mineral || normalizar(p.mineral).includes(normalizar(mineral))) &&
    (!etapa || etapaDe(p) === etapa) &&
    (!empresa || p.empresa === empresa)
  );
  const limpiar = () => { setBusqueda(''); setDepartamento(''); setMineral(''); setEtapa(''); setEmpresa(''); };
  const control = 'w-full rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 px-3 py-2 focus:ring-2 focus:ring-blue-500';


  return (
    <Layout activeCategory="atlas" currentDate={new Date().toISOString()}>
      <Head>
        <title>Mapa de Proyectos Mineros de San Juan 2026 | UG Noticias Mineras</title>
        <meta name="description" content="Guía técnica actualizada 2026 de los proyectos mineros en San Juan: Veladero, Los Azules (RIGI), Vicuña (Josemaría + Filo del Sol), Hualilán, Casposo y más. Empresas, ubicación, estado y recursos." />
        <meta property="og:title" content="Mapa de Proyectos Mineros de San Juan 2026 | UG Noticias Mineras" />
        <meta property="og:description" content="Guía técnica actualizada 2026 de los proyectos mineros en San Juan: empresas, ubicación, estado de desarrollo y recursos." />
        <meta property="og:image" content={`${SITE_URL}/logo.png`} />
        <meta property="og:url" content={`${SITE_URL}/proyectos-mineros-san-juan`} />
        <meta property="og:type" content="article" />
        <meta property="og:site_name" content="UG Noticias Mineras" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Mapa de Proyectos Mineros de San Juan 2026 | UG Noticias Mineras" />
        <meta name="twitter:description" content="Guía técnica actualizada de los proyectos mineros en San Juan." />
        <meta name="twitter:image" content={`${SITE_URL}/logo.png`} />
        <link rel="canonical" href={`${SITE_URL}/proyectos-mineros-san-juan`} />
      </Head>
      <div className="max-w-7xl mx-auto px-4 py-8">
        <section className="rounded-2xl bg-gradient-to-br from-blue-950 to-blue-700 text-white p-6 md:p-10 mb-6">
          <p className="text-sm font-semibold tracking-widest uppercase text-blue-200">UG Noticias Mineras · San Juan</p>
          <h1 className="text-3xl md:text-5xl font-bold mt-3 mb-4">Atlas Minero de San Juan</h1>
          <p className="max-w-3xl text-blue-100">Explorá los proyectos mineros de la provincia por mineral, departamento, empresa y etapa de desarrollo.</p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-7">
            {[
              ['Registros', proyectos.length],
              ['En operación', proyectos.filter(p => etapaDe(p) === 'Operación').length],
              ['Con cobre', proyectos.filter(p => normalizar(p.mineral).includes('cobre')).length],
              ['Con oro', proyectos.filter(p => normalizar(p.mineral).includes('oro')).length]
            ].map(([label, value]) => (
              <div key={label} className="rounded-xl bg-white/10 p-4">
                <p className="text-3xl font-bold">{value}</p><p className="text-sm text-blue-100">{label}</p>
              </div>
            ))}
          </div>
        </section>
        <p className="text-sm text-gray-600 dark:text-gray-300 mb-6">Base de agosto de 2026 con revisión documental parcial al 9 de diciembre de 2026. Los indicadores cuentan registros, no necesariamente proyectos individuales.</p>
        <section aria-label="Filtros del Atlas" className="rounded-2xl border border-blue-100 dark:border-blue-900 bg-white dark:bg-gray-800 p-5 mb-6">
          <label className="block font-semibold mb-2" htmlFor="atlas-busqueda">Buscar proyectos</label>
          <input id="atlas-busqueda" type="search" className={control} placeholder="Nombre, empresa, mineral..." value={busqueda} onChange={e => setBusqueda(e.target.value)} />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-4">
            {[
              ['Departamento', departamento, setDepartamento, [...departamentos, 'Sin precisar']],
              ['Mineral', mineral, setMineral, minerales],
              ['Etapa', etapa, setEtapa, etapas],
              ['Empresa', empresa, setEmpresa, [...new Set(proyectos.map(p => p.empresa))].sort()]
            ].map(([label, value, setter, opciones]) => (
              <label key={label} className="block text-sm font-semibold min-w-0">
                {label}
                <select className={control + ' mt-1'} value={value} onChange={e => setter(e.target.value)}>
                  <option value="">Todas las opciones</option>
                  {opciones.map(o => <option key={o} value={o}>{o}</option>)}
                </select>
              </label>
            ))}
          </div>
          <div className="flex flex-wrap items-center justify-between gap-3 mt-4">
            <p role="status" className="text-sm text-gray-600 dark:text-gray-300">{visibles.length} de {proyectos.length} registros</p>
            <button type="button" onClick={limpiar} className="rounded-lg border border-blue-500 text-blue-700 dark:text-blue-200 px-4 py-2">Limpiar filtros</button>
          </div>
        </section>
        <AtlasMapa proyectos={visibles} etapaDe={etapaDe} />
        {visibles.length === 0 && <p className="p-6 text-center">No hay resultados. Probá otros filtros.</p>}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {visibles.map((proyecto) => (
            <div
              key={proyecto.nombre}
              className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg border border-blue-100 dark:border-blue-900 overflow-hidden"
            >
              <div className="p-6">
                <h2 className="text-2xl font-bold text-blue-900 dark:text-blue-100 mb-3">
                  {proyecto.nombre}
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4 text-sm">
                  <div>
                    <span className="font-semibold text-gray-600 dark:text-gray-400">📍 Ubicación:</span>{' '}
                    {proyecto.ubicacion}
                  </div>
                  <div>
                    <span className="font-semibold text-gray-600 dark:text-gray-400">⛏️ Mineral:</span>{' '}
                    {proyecto.mineral}
                  </div>
                  <div>
                    <span className="font-semibold text-gray-600 dark:text-gray-400">🏢 Empresa:</span>{' '}
                    {proyecto.empresa}
                  </div>
                  <div>
                    <span className="font-semibold text-gray-600 dark:text-gray-400">📊 Estado:</span>{' '}
                    <span className={
                      proyecto.estado === 'Operación' || proyecto.estado.startsWith('Operación')
                        ? 'text-green-600'
                        : proyecto.estado.includes('Suspendido')
                        ? 'text-red-600'
                        : proyecto.estado.includes('Exploración')
                        ? 'text-yellow-600'
                        : 'text-blue-600'
                    }>
                      {proyecto.estado}
                    </span>
                  </div>
                </div>
                <p className="text-gray-700 dark:text-gray-300 mt-3">
                  {proyecto.descripcion}
                </p>
                {proyecto.fuente && <a href={proyecto.fuente} target="_blank" rel="noreferrer" className="block mt-3 text-sm underline text-blue-700 dark:text-blue-300">Consultar fuente documental</a>}
              </div>
            </div>
          ))}
        </div>
        <div className="mt-8 text-center">
          <Link href="/" legacyBehavior>
            <a className="inline-block bg-gradient-to-r from-blue-600 to-blue-800 text-white px-6 py-2 rounded-lg font-semibold hover:from-blue-700 hover:to-blue-900 transition-all">
              Volver al inicio
            </a>
          </Link>
        </div>
        <p className="mt-6 text-sm text-gray-500 dark:text-gray-400 italic text-center">
          Fecha de compilación declarada: agosto de 2026.
        </p>
      </div>
    </Layout>
  );
};

export default ProyectosSanJuan;
