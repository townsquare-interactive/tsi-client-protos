import { useState, type ComponentProps, useEffect } from 'react'
import Modal from '@/components/Modal'
import TooltipButton from './Button'
import type { TooltipEntity } from '@/components/Section/types'

import Header from './Header'
import Content from './Content'

type TooltipMobileProps = ComponentProps<'div'> & {
    tooltip: TooltipEntity
    /** Prototype: for the stuck section header, which is dark in light mode too */
    onDark?: boolean
}

export default function TooltipMobile(props: TooltipMobileProps) {
    const { tooltip, onDark = false } = props

    const [visible, setVisible] = useState(false)

    const onShow = () => setVisible(true)
    const onClose = () => setVisible(false)

    useEffect(() => {
        const body = document.body
        const classname = 'tooltip-header-bg'

        if (!body) return

        if (visible) {
            body.classList.add(classname)
        } else {
            body.classList.remove(classname)
        }
    }, [visible])

    return (
        <div className={props.className}>
            <TooltipButton onClick={onShow} onDark={onDark} />

            <Modal isOpen={visible} closeModal={onClose} className="tw-bg-white dark:tw-bg-slate-900">
                <Header.Mobile onClose={onClose}>{tooltip.title}</Header.Mobile>

                <div className="tw-overflow-y-scroll">
                    <Content content={tooltip.content} />
                </div>
            </Modal>
        </div>
    )
}
