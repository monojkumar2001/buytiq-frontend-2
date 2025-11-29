import { useState, useEffect } from 'react'
import { Container, Row, Col } from 'react-bootstrap'
import dynamic from 'next/dynamic'
import Sidebar from '@/components/DropLanding/Sidebar'
import Canvas from '@/components/DropLanding/Canvas'
import Toolbar from '@/components/DropLanding/Toolbar'
import { v4 as uuidv4 } from 'uuid'
import { mockApiService } from '../../../services/mockApiService'
import { useRouter } from 'next/router'
import { RiMenu2Fill } from 'react-icons/ri'
import Head from 'next/head'
import toast from 'react-hot-toast'
// Dynamically import DragDropContext to prevent SSR issues
const DragDropContext = dynamic(
    () => import('react-beautiful-dnd').then(mod => mod.DragDropContext),
    { ssr: false },
)

export default function Home() {
    const router = useRouter()
    const { page } = router.query

    const [pageId, setPageId] = useState(null)
    const [sections, setSections] = useState([])
    const [availableSections, setAvailableSections] = useState([])
    const [loading, setLoading] = useState(false)
    const [sidebarVisible, setSidebarVisible] = useState(false)

    // Get pageId from query string (e.g., ?page=2)
    useEffect(() => {
        if (page) {
            setPageId(Number(page))
        } else {
            // fallback or redirect if needed
            setPageId(1)
        }
    }, [page])

    // Load page data after pageId is set
    useEffect(() => {
        if (pageId) {
            loadAvailableSections()
            loadPage(pageId)
        }
    }, [pageId])

    const loadAvailableSections = async () => {
        try {
            const data = await mockApiService.getSections()
            setAvailableSections(data)
        } catch (error) {
            console.error('Error loading sections:', error)
        }
    }

    const loadPage = async id => {
        try {
            setLoading(true)
            const data = await mockApiService.getPage(id)
            setSections(data.sections || [])
        } catch (error) {
            console.error('Error loading page:', error)
        } finally {
            setLoading(false)
        }
    }

    const savePage = async () => {
        try {
            setLoading(true)
            await mockApiService.savePage(pageId, { sections })
            // alert('Page saved successfully!')
            toast.success('Page saved successfully!', {
                duration: 4000,
                position: 'top-right',
            })
        } catch (error) {
            console.error('Error saving page:', error)
            alert('Error saving page')
        } finally {
            setLoading(false)
        }
    }

    const onDragEnd = result => {
        const { destination, source, draggableId } = result

        if (!destination) return

        // From sidebar to canvas
        if (
            source.droppableId === 'sidebar' &&
            destination.droppableId === 'canvas'
        ) {
            const sectionType = availableSections.find(
                s => s.id === draggableId,
            )
            if (sectionType) {
                const newSection = {
                    id: uuidv4(),
                    type: sectionType.type,
                    data: { ...sectionType.defaultData },
                }

                const newSections = [...sections]
                newSections.splice(destination.index, 0, newSection)
                setSections(newSections)
            }
        }

        // Reordering within canvas
        if (
            source.droppableId === 'canvas' &&
            destination.droppableId === 'canvas'
        ) {
            const newSections = [...sections]
            const [reorderedSection] = newSections.splice(source.index, 1)
            newSections.splice(destination.index, 0, reorderedSection)
            setSections(newSections)
        }
    }

    const updateSection = (sectionId, newData) => {
        setSections(
            sections.map(section =>
                section.id === sectionId
                    ? { ...section, data: { ...section.data, ...newData } }
                    : section,
            ),
        )
    }

    const removeSection = sectionId => {
        setSections(sections.filter(section => section.id !== sectionId))
    }

    const clearCanvas = () => {
        if (confirm('Are you sure you want to clear all sections?')) {
            setSections([])
        }
    }

    const toggleSidebar = () => {
        setSidebarVisible(!sidebarVisible)
    }
    const onUpdateAllSections = newData => {
        setSections(
            sections.map(section => ({
                ...section,
                data: {
                    ...section.data,
                    ...newData,
                },
            })),
        )
    }

    const onAddSection = (sectionTemplate) => {
        const newSection = {
            id: uuidv4(),
            type: sectionTemplate.type,
            data: sectionTemplate.defaultData || {},
        }
        setSections(prevSections => [...prevSections, newSection])
        toast.success(`${sectionTemplate.name} section added!`, {
            duration: 3000,
            position: 'top-right',
        })
    }

    const onUpdateHeader = (headerData) => {
        if (headerData.sectionIndex !== undefined) {
            // Update specific section's navTitle
            setSections(prevSections => 
                prevSections.map((section, index) => 
                    index === headerData.sectionIndex 
                        ? { ...section, data: { ...section.data, navTitle: headerData.navTitle } }
                        : section
                )
            )
        } else {
            // Update header section data
            setSections(prevSections => 
                prevSections.map(section => 
                    section.type === 'header' 
                        ? { ...section, data: { ...section.data, ...headerData } }
                        : section
                )
            )
        }
    }
    return (
        <>
            <Head>
                <title>Update Your Landing Page – BuyTiq</title>
                <meta
                    name="description"
                    content="Easily update your BuyTiq landing page content, branding, and layout to reflect your latest offers and business goals."
                />
                <meta
                    name="keywords"
                    content="BuyTiq landing update, edit landing page, customize store, update eCommerce site, landing page editor, branding update"
                />

                <meta
                    property="og:title"
                    content="Update Your Landing Page – BuyTiq"
                />
                <meta
                    property="og:description"
                    content="Make changes to your BuyTiq landing page with ease. Customize your content and design to match your brand identity."
                />
                <meta
                    property="og:url"
                    content="https://www.buytiq.com/landing/update"
                />
                <meta property="og:type" content="website" />
                <meta property="og:site_name" content="BuyTiq" />
                <meta property="og:image" content="/assets/img/meta/1.jpg" />
                <meta property="image" content="/assets/img/meta/1.jpg" />

                <link
                    rel="canonical"
                    href="https://www.buytiq.com/landing/update"
                />
                <meta name="robots" content="index, follow" />
                <link rel="icon" type="image/png" href="/favicon.png" />
            </Head>

            <div className="page-builder d-flex flex-column min-vh-100">
                <Toolbar
                    toggleSidebar={toggleSidebar}
                    onSave={savePage}
                    sections={sections}
                    section={sections.length > 0 ? sections[0] : null}
                    onLoad={() => loadPage(pageId)}
                    onClear={clearCanvas}
                    loading={loading}
                    onUpdateAllSections={onUpdateAllSections}
                    availableSections={availableSections}
                    onAddSection={onAddSection}
                />

                <DragDropContext onDragEnd={onDragEnd}>
                    <Container fluid className="flex-grow-1">
                        <Row className="min-vh-100">
                            <Col
                                lg={3}
                                className={`p-0 ${
                                    sidebarVisible
                                        ? 'd-block'
                                        : 'd-none d-lg-block'
                                }`}>
                                <Sidebar
                                    sections={availableSections}
                                    toggleSidebar={toggleSidebar}
                                    sidebarVisible={sidebarVisible}
                                    pageId={pageId}
                                    onClose={() => setSidebarVisible(false)}
                                />
                            </Col>
                            <Col lg={9} className="p-0">
                                <Canvas
                                    sections={sections}
                                    pageId={pageId}
                                    onUpdateSection={updateSection}
                                    onRemoveSection={removeSection}
                                    onUpdateHeader={onUpdateHeader}
                                />
                            </Col>
                        </Row>
                    </Container>
                </DragDropContext>
            </div>
        </>
    )
}
