import React, { useState, useEffect } from 'react';
import { saveAs } from 'file-saver';
import styles from './CertificatePage.module.css';

interface Certificate {
  id: string;
  title: string;
  date: string;
  description: string;
  downloadUrl?: string;
}

const CertificatePage: React.FC = () => {
  const [certificates, setCertificates] = useState<Certificate[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchCertificates = async () => {
      try {
        // TODO: Replace with actual API call
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        // Mock data
        const mockCertificates: Certificate[] = [
          {
            id: '1',
            title: 'COVID-19 Vaccination Certificate',
            date: '2023-06-15',
            description: 'Proof of COVID-19 vaccination (2 doses)',
            downloadUrl: '/certificates/covid-vaccine.pdf'
          },
          {
            id: '2',
            title: 'Annual Health Checkup',
            date: '2023-01-10',
            description: 'Comprehensive health checkup results',
            downloadUrl: '/certificates/health-checkup-2023.pdf'
          },
          {
            id: '3',
            title: 'Dental Checkup',
            date: '2022-11-05',
            description: 'Routine dental examination and cleaning',
            downloadUrl: '/certificates/dental-checkup-2022.pdf'
          }
        ];
        
        setCertificates(mockCertificates);
      } catch (err) {
        setError('Failed to load certificates. Please try again later.');
        console.error('Error fetching certificates:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchCertificates();
  }, []);

  const handleDownload = (certificate: Certificate) => {
    if (certificate.downloadUrl) {
      const blob = new Blob(
        [`Certificate: ${certificate.title}\nDate: ${new Date(certificate.date).toLocaleDateString()}\n${certificate.description}`], 
        { type: 'text/plain;charset=utf-8' }
      );
      saveAs(blob, `${certificate.title.toLowerCase().replace(/\s+/g, '-')}.txt`);
    }
  };

  if (loading) {
    return (
      <div className={styles.loadingContainer}>
        <div className={styles.loadingSpinner}></div>
      </div>
    );
  }

  return (
    <div className={styles.pageContainer}>
      <header className={styles.header}>
        <h1 className={styles.title}>My Certificates</h1>
        <p className={styles.subtitle}>
          View and download your health and vaccination certificates.
        </p>
      </header>

      {error && (
        <div className={styles.errorContainer}>
          <svg 
            className={styles.errorIcon} 
            fill="currentColor" 
            viewBox="0 0 20 20"
          >
            <path 
              fillRule="evenodd" 
              d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" 
              clipRule="evenodd" 
            />
          </svg>
          <p className={styles.errorText}>{error}</p>
        </div>
      )}

      {certificates.length === 0 ? (
        <div className={styles.emptyState}>
          <svg 
            className={styles.emptyIcon} 
            fill="none" 
            stroke="currentColor" 
            viewBox="0 0 24 24"
          >
            <path 
              strokeLinecap="round" 
              strokeLinejoin="round" 
              strokeWidth="1" 
              d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" 
            />
          </svg>
          <h3 className={styles.emptyTitle}>No certificates found</h3>
          <p className={styles.emptyDescription}>
            You don't have any certificates yet.
          </p>
        </div>
      ) : (
        <ul className={styles.certificateList}>
          {certificates.map((certificate) => (
            <li key={certificate.id} className={styles.certificateItem}>
              <div className={styles.certificateHeader}>
                <h3 className={styles.certificateTitle}>
                  {certificate.title}
                </h3>
                <button
                  onClick={() => handleDownload(certificate)}
                  className={styles.downloadButton}
                  aria-label={`Download ${certificate.title}`}
                >
                  Download
                </button>
              </div>
              <p className={styles.certificateDescription}>
                {certificate.description}
              </p>
              <div className={styles.certificateDate}>
                <svg 
                  className={styles.dateIcon} 
                  fill="currentColor" 
                  viewBox="0 0 20 20"
                >
                  <path 
                    fillRule="evenodd" 
                    d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z" 
                    clipRule="evenodd" 
                  />
                </svg>
                {new Date(certificate.date).toLocaleDateString()}
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default CertificatePage;