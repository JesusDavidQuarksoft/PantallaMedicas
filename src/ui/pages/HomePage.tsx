import './HomePage.css';

export const HomePage = () => {
  return (
    <div className="home-page">
      <h1>Bienvenido a Medical App</h1>
      <p>Sistema de gestión médica con arquitectura hexagonal</p>
      
      <div className="cards-container">
        <div className="card">
          <h3>Pacientes</h3>
          <p className="card-number">150</p>
          <p className="card-description">Pacientes registrados</p>
        </div>
        
        <div className="card">
          <h3>Citas Hoy</h3>
          <p className="card-number">12</p>
          <p className="card-description">Citas programadas</p>
        </div>
        
        <div className="card">
          <h3>Urgencias</h3>
          <p className="card-number">3</p>
          <p className="card-description">Casos activos</p>
        </div>
        
        <div className="card">
          <h3>Historias Clínicas</h3>
          <p className="card-number">245</p>
          <p className="card-description">Total de registros</p>
        </div>
      </div>
    </div>
  );
};
