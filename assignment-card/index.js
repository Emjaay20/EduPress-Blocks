( function ( blocks, element, blockEditor, components, i18n ) {
	const el = element.createElement;
	const useBlockProps = blockEditor.useBlockProps;
	const RichText = blockEditor.RichText;
	const InspectorControls = blockEditor.InspectorControls;
	const PanelBody = components.PanelBody;
	const TextControl = components.TextControl;
	const SelectControl = components.SelectControl;
	const __ = i18n.__;

	blocks.registerBlockType( 'edupress/assignment-card', {
		edit: function ( props ) {
			const attributes = props.attributes;
			const setAttributes = props.setAttributes;
			const blockProps = useBlockProps( {
				className: 'edupress-assignment-card',
			} );

			return el(
				element.Fragment,
				null,
				el(
					InspectorControls,
					null,
					el(
						PanelBody,
						{ title: __( 'Assignment Settings', 'edupress-blocks' ), initialOpen: true },
						el( TextControl, {
							label: __( 'Deadline', 'edupress-blocks' ),
							value: attributes.deadline,
							onChange: function ( value ) {
								setAttributes( { deadline: value } );
							},
						} ),
						el( SelectControl, {
							label: __( 'Status', 'edupress-blocks' ),
							value: attributes.status,
							options: [
								{ label: __( 'Open', 'edupress-blocks' ), value: 'Open' },
								{ label: __( 'Submitted', 'edupress-blocks' ), value: 'Submitted' },
								{ label: __( 'Closed', 'edupress-blocks' ), value: 'Closed' },
							],
							onChange: function ( value ) {
								setAttributes( { status: value } );
							},
						} )
					)
				),
				el(
					'div',
					blockProps,
					el( 'p', { className: 'edupress-assignment-card__label' }, __( 'Assignment', 'edupress-blocks' ) ),
					el( RichText, {
						tagName: 'h3',
						className: 'edupress-assignment-card__title',
						value: attributes.assignmentTitle,
						placeholder: __( 'Assignment title…', 'edupress-blocks' ),
						onChange: function ( value ) {
							setAttributes( { assignmentTitle: value } );
						},
					} ),
					el(
						'p',
						{ className: 'edupress-assignment-card__deadline' },
						__( 'Deadline: ', 'edupress-blocks' ),
						el( 'span', { className: 'edupress-assignment-card__deadline-value' }, attributes.deadline )
					),
					el(
						'p',
						{ className: 'edupress-assignment-card__status' },
						__( 'Status: ', 'edupress-blocks' ),
						el( 'span', { className: 'edupress-assignment-card__status-value' }, attributes.status )
					)
				)
			);
		},

		save: function ( props ) {
			const attributes = props.attributes;
			const blockProps = blockEditor.useBlockProps.save( {
				className: 'edupress-assignment-card',
			} );

			return el(
				'div',
				blockProps,
				el( 'p', { className: 'edupress-assignment-card__label' }, 'Assignment' ),
				el( RichText.Content, {
					tagName: 'h3',
					className: 'edupress-assignment-card__title',
					value: attributes.assignmentTitle,
				} ),
				el(
					'p',
					{ className: 'edupress-assignment-card__deadline' },
					'Deadline: ',
					el( 'span', { className: 'edupress-assignment-card__deadline-value' }, attributes.deadline )
				),
				el(
					'p',
					{ className: 'edupress-assignment-card__status' },
					'Status: ',
					el( 'span', { className: 'edupress-assignment-card__status-value' }, attributes.status )
				)
			);
		},
	} );
} )(
	window.wp.blocks,
	window.wp.element,
	window.wp.blockEditor,
	window.wp.components,
	window.wp.i18n
);
