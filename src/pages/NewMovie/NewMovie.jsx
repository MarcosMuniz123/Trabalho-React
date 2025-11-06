import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import styles from './NewMovie.module.css';

const API_URL = 'https://690d0e41a6d92d83e85053b7.mockapi.io/filmes';
const NewMovie = () => {
  const navigate = useNavigate();

  const [titulo, setTitulo] = useState('');
  const [sinopse, setSinopse] = useState('');
  const [imagem, setImagem] = useState('');
  const [error, setError] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!titulo || !sinopse || !imagem) { 
      setError('Por favor, preencha todos os campos.');
      return;
    }
    
    setIsSubmitting(true);
    setError(null);

    try {
      const newMovie = {
        titulo: titulo,
        sinopse: sinopse,
        imagem: imagem,
      };

      const response = await axios.post(API_URL, newMovie); 

      console.log('Filme criado:', response.data);
      alert('Filme cadastrado com sucesso!');
      
      navigate('/');

    } catch (err) {
      setError('Ocorreu um erro ao cadastrar o filme. Tente novamente.');
      console.error(err);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className={styles.formContainer}>
      <h1>Cadastrar Novo Filme</h1>
      <form onSubmit={handleSubmit}>
        <div className={styles.formControl}>
          <label htmlFor="titulo">Título:</label>
          <input
            type="text"
            id="titulo"
            value={titulo}
            onChange={(e) => setTitulo(e.target.value)}
            placeholder="Digite o título do filme"
          />
        </div>
        
        <div className={styles.formControl}>
          <label htmlFor="imagem">URL da Imagem:</label>
          <input
            type="text"
            id="imagem"
            value={imagem}
            onChange={(e) => setImagem(e.target.value)}
            placeholder="Cole a URL de uma capa"
          />
        </div>

        <div className={styles.formControl}>
          <label htmlFor="sinopse">Sinopse:</label>
          <textarea
            id="sinopse"
            value={sinopse}
            onChange={(e) => setSinopse(e.target.value)}
            placeholder="Digite a sinopse do filme"
          ></textarea>
        </div>
        
        {error && <p className={styles.errorMessage}>{error}</p>}
        
        <button type="submit" disabled={isSubmitting}>
          {isSubmitting ? 'Enviando...' : 'Cadastrar Filme'}
        </button>
      </form>
    </div>
  );
};

export default NewMovie;