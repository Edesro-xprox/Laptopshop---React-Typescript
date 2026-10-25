import LoadingOverlay from '../components/LoadingOverlay';
import { useRegister } from '../hooks/useRegister';

const RoutePage = () =>{
    const { loading, username, setUsername, password, setPassword, confirmPassword, setConfirmPassword, handleNewRegister, handleBack } = useRegister();

    return(
        <div
            className="d-flex justify-content-center align-items-center min-vh-100"
            style={{
                padding: '24px',
                background: 'radial-gradient(circle at top left, #fff4e5 0, transparent 36%), linear-gradient(135deg, #f8fafc 0%, #eef2f7 100%)'
            }}
        >
            <LoadingOverlay open={loading}></LoadingOverlay>
            <div
                className="block"
                style={{
                    width: '420px',
                    maxWidth: '100%',
                    boxSizing: 'border-box',
                    borderRadius: '24px',
                    backgroundColor: '#ffffff',
                    color: '#172033',
                    boxShadow: '0 24px 64px rgba(23, 32, 51, 0.14)',
                    padding: '40px',
                    border: '1px solid rgba(23, 32, 51, 0.08)',
                    borderTop: '4px solid #e99401'
                }}
            >
                <div className="text-center fw-bold fs-3" style={{ letterSpacing: '-0.04em' }}>
                    <span style={{ color: '#172033' }}>Next</span>
                    <span style={{ color: '#e99401' }}>Shop</span>
                </div>

                <div className="mt-4">
                    <label htmlFor="username" className="fw-bold block" style={{ color: '#344054' }}>
                        Usuario:
                    </label>
                    <input
                        type="text"
                        id="username"
                        placeholder="Ingresa tu usuario"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        className="form-control block mt-2"
                    />
                </div>

                <div className="mt-4">
                    <label htmlFor="password" className="fw-bold" style={{ color: '#344054' }}>
                        Contraseña:
                    </label>
                    <input
                        type="password"
                        id="password"
                        placeholder="Ingresa tu contraseña"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="form-control block mt-2"
                    />
                </div>

                <div className="mt-4">
                    <label htmlFor="confirmPassword" className="fw-bold" style={{ color: '#344054' }}>
                        Confirmar contraseña:
                    </label>
                    <input
                        type="password"
                        id="confirmPassword"
                        placeholder="Confirma tu contraseña"
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        className="form-control block mt-2"
                    />
                </div>

                <div className="d-flex justify-content-center mt-5">
                    <button
                        type="button"
                        onClick={handleNewRegister}
                        className="btn"
                        style={{
                            width: '100%',
                            padding: '12px 20px',
                            border: 'none',
                            borderRadius: '12px',
                            background: 'linear-gradient(135deg, #f2a900 0%, #e18400 100%)',
                            color: '#ffffff',
                            fontWeight: 700,
                            letterSpacing: '0.04em',
                            boxShadow: '0 8px 18px rgba(225, 132, 0, 0.24)'
                        }}
                    >
                        Guardar
                    </button>
                </div>
        
                <div className="form-question mt-3 text-center" style={{ marginTop: '20px' }}>
                    <a
                        className="question"
                        onClick={handleBack}
                        style={{ color: '#667085', fontWeight: 500, textDecoration: 'none' }}
                    >
                        Volver
                    </a>
                </div>
            </div>
        </div>
    )
}

export default RoutePage;