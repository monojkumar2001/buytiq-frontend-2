import React, { useState, useEffect, useCallback } from 'react';
import LayoutModal from '../AllModel/LayoutModal';
import toast from 'react-hot-toast';
import axios from 'axios';
import useSWR, { mutate } from 'swr';
import { fetcher } from '@/lib/fetcher';

const LandingMetaSeo = ({ shop, baseUri, user }) => {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [title, setTitle] = useState('');
    const [metakeyword, setMetaKeyword] = useState('');
    const [description, setDescription] = useState('');

    // Fetch Existing SEO Data
    const { data: seoData, error } = useSWR(
        user ? `${baseUri}/api/landing-pages/seo/${user.id}` : null,
        fetcher
    );

    // Load Existing Data in State
    useEffect(() => {
        if (seoData) {
            setTitle(seoData.title || '');
            setMetaKeyword(seoData.metakeyword || '');
            setDescription(seoData.description || '');
        }
    }, [seoData]);

    // Handle error
    useEffect(() => {
        if (error) {
            console.error('Error fetching SEO data:', error);
        }
    }, [error]);

    // Handle Form Submission (Send JSON Data)
    const handleUpload = useCallback(async (e) => {
        e.preventDefault();

        if (!title.trim()) {
            toast.error('Page title is required!', { position: 'top-right' });
            return;
        }

        // JSON Data তৈরি করা হলো
        const jsonData = {
            user_id: user.id,
            shop_id: shop?.id,
            seo_settings: {
                title,
                metakeyword,
                description
            }
        };

        try {
            await axios.post(`${baseUri}/api/landing-pages/seo`, jsonData, {
                headers: {
                    'Content-Type': 'application/json'
                }
            });

            toast.success('SEO data submitted successfully!', { position: 'top-right' });

            // Refresh SEO Data
            mutate(`${baseUri}/api/landing-pages/seo/${user.id}`);

            // Close Modal
            setIsModalOpen(false);
        } catch (error) {
            console.error('Error submitting SEO data:', error.response?.data || error);
            toast.error('Failed to submit SEO data!', { position: 'top-right' });
        }
    }, [title, metakeyword, description, user.id, shop?.id, baseUri]);

    return (
        <div className="custom-element-item">
            <div className="custom-element-header">
                <div className="custom-element-title">
                    <h3>SEO Settings</h3>
                    <p>Provide a title, meta keyword, and description for better search ranking.</p>
                </div>
                <button className="custom-btn-alt" onClick={() => setIsModalOpen(true)}>
                    <span>Update SEO</span>
                </button>
            </div>

            {/* SEO Update Modal */}
            <LayoutModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)}>
                <div className="custom-content-wrapper">
                    <form onSubmit={handleUpload}>
                        <h4 className="custom-theme-title">Update Page Title, Meta Keyword & Description</h4>

                        <div className="form-input-item mt-3">
                            <label htmlFor="title">Page Title (SEO) *</label>
                            <input
                                type="text"
                                name="title"
                                id="title"
                                placeholder="Enter Your Page Title"
                                value={title}
                                onChange={(e) => setTitle(e.target.value)}
                                required
                            />
                        </div>

                        <div className="form-input-item mt-3">
                            <label htmlFor="metakeyword">Meta Keyword *</label>
                            <input
                                type="text"
                                name="metakeyword"
                                id="metakeyword"
                                placeholder="Enter Your Page Meta Keyword"
                                value={metakeyword}
                                onChange={(e) => setMetaKeyword(e.target.value)}
                            />
                        </div>

                        <div className="form-input-item mt-3">
                            <label htmlFor="description">Page Description (SEO)</label>
                            <textarea
                                name="description"
                                id="description"
                                placeholder="Enter Your Description"
                                value={description}
                                onChange={(e) => setDescription(e.target.value)}
                                cols="30"
                                rows="6"
                            ></textarea>
                        </div>

                        <div className="model-btn-items">
                            <button className="custom-btn-alt" type="submit">
                                Save Changes
                            </button>
                            <button
                                type="button"
                                className="close-button"
                                onClick={() => setIsModalOpen(false)}
                            >
                                Cancel
                            </button>
                        </div>
                    </form>
                </div>
            </LayoutModal>
        </div>
    );
};

export default LandingMetaSeo;
