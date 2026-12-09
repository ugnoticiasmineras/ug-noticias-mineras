// pages/proyectos-mineros-san-juan.js
import Head from 'next/head';
import Link from 'next/link';
import Layout from '../components/Layout';
import { proyectos } from '../data/proyectos-mineros-san-juan';

const SITE_URL = 'https://ugnoticiasmineras.com';

const ProyectosSanJuan = () => {


  return (
    <Layout currentDate={new Date().toISOString()}>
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
      <div className="max-w-4xl mx-auto px-4 py-8">
        <h1 className="text-3xl md:text-4xl font-bold text-blue-900 dark:text-blue-100 mb-6">
          Mapa de Proyectos Mineros de San Juan 2026
        </h1>
        <p className="text-gray-700 dark:text-gray-300 mb-4">
          San Juan alberga algunos de los proyectos mineros más relevantes de Argentina y Sudamérica,
          con presencia de oro, plata, cobre y litio. Esta guía técnica reúne información actualizada
          sobre operadores, ubicación, estado de desarrollo y contexto geológico de más de 20 proyectos
          en los departamentos de Iglesia, Calingasta, Jáchal y Ullum, incluyendo los primeros proyectos
          aprobados bajo el régimen RIGI.
        </p>
        <p className="text-sm text-gray-500 dark:text-gray-400 italic mb-6">
          Información compilada a agosto de 2026 a partir de fuentes públicas (comunicados de compañías,
          Secretaría de Minería de San Juan y organismos provinciales). El estado de los proyectos puede
          variar según estudios, aprobaciones ambientales y decisiones de inversión.
        </p>
        <div className="bg-gradient-to-r from-blue-900 to-blue-700 h-1 w-24 mb-8"></div>
        <div className="space-y-8">
          {proyectos.map((proyecto, index) => (
            <div
              key={index}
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
          Última actualización: {new Date().toLocaleDateString('es-AR', { day: 'numeric', month: 'long', year: 'numeric' })}
        </p>
      </div>
    </Layout>
  );
};

export default ProyectosSanJuan;
