import React, { useEffect, useRef } from 'react';
import { HiCalculator } from 'react-icons/hi';
import 'mathlive/static.css';

export default function MathInput({ value, onChange, placeholder = "Enter math expression..." }) {
    const mathFieldRef = useRef(null);
    const containerRef = useRef(null);

    useEffect(() => {
        if (!containerRef.current) return;


        import('mathlive').then((MathLive) => {
            if (mathFieldRef.current) return;



            const mf = new MathLive.MathfieldElement({
                virtualKeyboardMode: 'manual',
            });

            // Set initial value
            if (value) {
                mf.setValue(value);
            }

            // Listen for input changes
            mf.addEventListener('input', () => {
                const latex = mf.getValue();
                onChange(latex);
            });

            // Append to container
            containerRef.current.innerHTML = '';
            containerRef.current.appendChild(mf);
            mathFieldRef.current = mf;
        });

        // Cleanup
        return () => {
            if (mathFieldRef.current) {
                mathFieldRef.current.remove();
                mathFieldRef.current = null;
            }
        };
    }, []);

    // Update value when prop changes
    useEffect(() => {
        if (mathFieldRef.current && value !== mathFieldRef.current.getValue()) {
            mathFieldRef.current.setValue(value || '');
        }
    }, [value]);

    const toggleKeyboard = () => {
        if (mathFieldRef.current) {
            import('mathlive').then(() => {
                if (window.mathVirtualKeyboard.visible) {
                    window.mathVirtualKeyboard.hide();
                } else {
                    mathFieldRef.current.focus();
                    window.mathVirtualKeyboard.show();
                }
            });
        }
    };

    return (
        <div className="math-input-wrapper">
            <div
                ref={containerRef}
                className="math-input-field"
                style={{
                    border: '2px solid #e5e7eb',
                    borderRadius: '8px',
                    padding: '12px',
                    minHeight: '50px',
                    fontSize: '18px',
                    backgroundColor: 'white'
                }}
            />
            <button
                type="button"
                onClick={toggleKeyboard}
                className="math-keyboard-toggle"
                style={{
                    marginTop: '8px',
                    padding: '8px 16px',
                    background: '#8b5cf6',
                    color: 'white',
                    border: 'none',
                    borderRadius: '6px',
                    cursor: 'pointer',
                    fontSize: '14px',
                    fontWeight: '500'
                }}
            >
                <HiCalculator className="button-icon" /> Math Keyboard
            </button>
        </div>
    );
}
