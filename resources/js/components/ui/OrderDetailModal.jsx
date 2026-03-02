import { useState, useEffect } from 'react';
import { Icon } from '@iconify/react';
import { Link } from 'react-router-dom';
import Button from './Button';
import Badge from './Badge';

const statusConfig = {
    delivered: { label: 'Delivered', variant: 'success', icon: 'solar:check-read-bold' },
    shipped: { label: 'Shipped', variant: 'brand', icon: 'solar:routing-2-bold' },
    processing: { label: 'Processing', variant: 'warning', icon: 'solar:clock-circle-bold' },
    cancelled: { label: 'Cancelled', variant: 'danger', icon: 'solar:close-circle-bold' },
};

const mockOrderDetails = {
    'NXM-48291': [
        { id: 1, name: 'Quantum Chronograph Elite', price: 299.99, quantity: 1, vendor: 'Chrono Vault', image: 'https://images.unsplash.com/photo-1524805444758-089113d48a6d?auto=format&fit=crop&q=80&w=200' },
        { id: 2, name: 'HyperLite Urban Shell', price: 29.99, quantity: 1, vendor: 'Aero Dynamics', image: 'https://images.unsplash.com/photo-1556821840-0063f698b671?auto=format&fit=crop&q=80&w=200' }
    ],
    'NXM-39142': [
        { id: 3, name: 'Acoustic Nullification Pods', price: 79.99, quantity: 1, vendor: 'Sonic Architecture', image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&q=80&w=200' }
    ],
    'NXM-27603': [
        { id: 4, name: 'Aero Carbon Cycle Frame', price: 599.00, quantity: 1, vendor: 'Velocity Labs', image: 'https://images.unsplash.com/photo-1485965120184-e220f721d03e?auto=format&fit=crop&q=80&w=200' }
    ],
    'NXM-18524': [
        { id: 5, name: 'Monolith Storage Array (2TB)', price: 120.00, quantity: 1, vendor: 'DataCore', image: 'https://images.unsplash.com/photo-1531297172867-4d5612457884?auto=format&fit=crop&q=80&w=200' },
        { id: 6, name: 'Precision Glide Mouse', price: 24.97, quantity: 1, vendor: 'Input Mechanisms', image: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?auto=format&fit=crop&q=80&w=200' },
        { id: 7, name: 'Tactile Mechanical Board', price: 10.00, quantity: 1, vendor: 'Input Mechanisms', image: 'https://images.unsplash.com/photo-1595225476474-87563907a212?auto=format&fit=crop&q=80&w=200' }
    ]
};

const OrderDetailModal = ({ order, isOpen, onClose }) => {
    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'auto';
        }
        return () => {
            document.body.style.overflow = 'auto';
        };
    }, [isOpen]);

    if (!isOpen || !order) return null;

    const items = mockOrderDetails[order.id] || [];
    const config = statusConfig[order.status] || statusConfig.processing;

    const subtotal = items.reduce((sum, item) => sum + (item.price * item.quantity), 0) || order.total - 15;
    const shipping = 10.00;
    const tax = 5.00;

    return (
        <div className="fixed inset-0 z-[120] flex items-center justify-center p-4 sm:p-6 group/modal">
            {/* Backdrop */}
            <div
                className="absolute inset-0 bg-black/60 backdrop-blur-md transition-opacity duration-500 animate-fade-in"
                onClick={onClose}
            />

            {/* Modal Container */}
            <div className="relative w-full max-w-2xl bg-white rounded-[32px] sm:rounded-[40px] shadow-2xl overflow-hidden flex flex-col max-h-[90vh] animate-scale-in">
                {/* Header */}
                <div className="flex items-center justify-between p-6 sm:p-8 border-b border-gray-100 bg-gray-50/50">
                    <div>
                        <div className="flex items-center gap-3 mb-2">
                            <h2 className="text-xl sm:text-2xl font-black text-black tracking-tight flex items-center gap-2">
                                <Icon icon="solar:box-bold-duotone" className="w-6 h-6 text-[var(--color-brand)]" />
                                Archive Request
                            </h2>
                            <Badge variant={config.variant} className="flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] uppercase font-black tracking-widest">
                                <Icon icon={config.icon} className="w-3 h-3" />
                                {config.label}
                            </Badge>
                        </div>
                        <p className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400">Node: {order.id} • {order.date}</p>
                    </div>
                    <button
                        onClick={onClose}
                        className="w-10 h-10 bg-white border border-gray-100 hover:bg-black hover:text-white rounded-2xl flex items-center justify-center transition-all shadow-sm"
                    >
                        <Icon icon="solar:close-square-bold" className="w-5 h-5" />
                    </button>
                </div>

                {/* Body */}
                <div className="flex-1 overflow-y-auto p-6 sm:p-8 custom-scrollbar">

                    {/* Items List */}
                    <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-gray-400 mb-6 flex items-center gap-2">
                        <Icon icon="solar:box-minimalistic-bold" className="w-4 h-4" />
                        Procured Artifacts
                    </h3>

                    <div className="space-y-4 mb-8">
                        {items.length > 0 ? items.map(item => (
                            <div key={item.id} className="flex flex-col sm:flex-row sm:items-center gap-4 p-4 rounded-2xl border border-gray-100 bg-white hover:border-black/10 transition-colors">
                                <div className="w-16 h-16 rounded-xl bg-gray-50 overflow-hidden flex-shrink-0">
                                    <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                                </div>
                                <div className="flex-1 min-w-0">
                                    <p className="font-bold text-sm text-black truncate">{item.name}</p>
                                    <p className="text-[10px] font-black uppercase tracking-widest text-gray-400 mt-1">{item.vendor} • Qty: {item.quantity}</p>
                                </div>
                                <div className="text-right">
                                    <span className="font-black text-sm tracking-tighter">${(item.price * item.quantity).toFixed(2)}</span>
                                </div>
                            </div>
                        )) : (
                            <div className="p-8 text-center border-2 border-dashed border-gray-100 rounded-[24px]">
                                <Icon icon="solar:box-broken" className="w-10 h-10 text-gray-300 mx-auto mb-3" />
                                <p className="text-xs font-black uppercase tracking-widest text-gray-400">Artifact Details Encrypted</p>
                            </div>
                        )}
                    </div>

                    {/* Summary */}
                    <div className="bg-gray-50 rounded-[24px] p-6 border border-gray-100 space-y-3">
                        <div className="flex justify-between items-center">
                            <span className="text-[10px] font-black uppercase tracking-widest text-gray-400">Foundation</span>
                            <span className="text-xs font-black tracking-tight tabular-nums">${subtotal.toFixed(2)}</span>
                        </div>
                        <div className="flex justify-between items-center">
                            <span className="text-[10px] font-black uppercase tracking-widest text-gray-400">Logistics</span>
                            <span className="text-xs font-black tracking-tight tabular-nums">${shipping.toFixed(2)}</span>
                        </div>
                        <div className="flex justify-between items-center">
                            <span className="text-[10px] font-black uppercase tracking-widest text-gray-400">Duties</span>
                            <span className="text-xs font-black tracking-tight tabular-nums">${tax.toFixed(2)}</span>
                        </div>
                        <div className="pt-4 mt-4 border-t border-gray-200">
                            <div className="flex justify-between items-end">
                                <span className="text-[10px] font-black uppercase tracking-[0.3em] text-gray-500">Total Settlement</span>
                                <span className="text-2xl font-black text-black tracking-tighter tabular-nums">${order.total.toFixed(2)}</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Footer */}
                <div className="p-6 sm:p-8 border-t border-gray-100 bg-gray-50/50 flex flex-col sm:flex-row gap-4 justify-between items-center">
                    <Button variant="ghost" className="w-full sm:w-auto text-[10px] font-black uppercase tracking-widest">
                        <Icon icon="solar:document-text-bold" className="w-4 h-4 mr-2" /> Download Invoice
                    </Button>
                    <div className="flex gap-4 w-full sm:w-auto">
                        <Button variant="secondary" onClick={onClose} className="flex-1 sm:flex-none">Close</Button>
                        <Button variant="primary" className="flex-1 sm:flex-none">Track Delivery</Button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default OrderDetailModal;
