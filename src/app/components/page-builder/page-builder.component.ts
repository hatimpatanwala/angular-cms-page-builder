// import {
//   Component,
//   OnInit,
//   OnDestroy,
//   ViewChild,
//   ElementRef,
//   AfterViewInit,
//   CUSTOM_ELEMENTS_SCHEMA,
// } from '@angular/core';
// import { CommonModule } from '@angular/common';
// import grapesjs, { Editor } from 'grapesjs';
// import 'grapesjs/dist/css/grapes.min.css';

// // Import plugins
// import gjsPresetWebpage from 'grapesjs-preset-webpage';
// import gjsBlocksBasic from 'grapesjs-blocks-basic';
// import gjsPluginForms from 'grapesjs-plugin-forms';

// // Import our custom components
// import { HeaderComponent } from '../../shared/components/header/header.component';
// import { HeroComponent } from '../../shared/components/hero/hero.component';
// import { FeatureComponent } from '../../shared/components/feature/feature.component';
// import { FooterComponent } from '../../shared/components/footer/footer.component';
// import { ComponentLoaderService } from '../../shared/services/component-loader.service';
// import {
//   ComponentFactoryResolver,
//   ApplicationRef,
//   Injector,
// } from '@angular/core';

// @Component({
//   selector: 'app-page-builder',
//   standalone: true,
//   imports: [
//     CommonModule,
//     HeaderComponent,
//     HeroComponent,
//     FeatureComponent,
//     FooterComponent,
//   ],
//   schemas: [CUSTOM_ELEMENTS_SCHEMA],
//   template: `
//     <div class="page-builder-container">
//       <div #grapesContainer class="grapes-container"></div>
//     </div>
//   `,
//   styles: [
//     `
//       .page-builder-container {
//         height: 100%;
//         width: 100%;
//       }

//       .grapes-container {
//         height: 100%;
//         width: 100%;
//       }

//       /* Custom GrapesJS styling */
//       :host ::ng-deep {
//         .gjs-cv-canvas {
//           background: #f8f9fa;
//         }

//         .gjs-block {
//           border-radius: 6px;
//           transition: all 0.2s ease;
//         }

//         .gjs-block:hover {
//           transform: translateY(-2px);
//           box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
//         }

//         .gjs-pn-panel {
//           background: #ffffff;
//           border: 1px solid #e9ecef;
//         }

//         .gjs-pn-btn {
//           border-radius: 4px;
//           margin: 2px;
//         }

//         .gjs-pn-btn.gjs-pn-active {
//           background: #007bff;
//           color: white;
//         }

//         /* Responsive canvas */
//         .gjs-cv-canvas__frames {
//           background: #ffffff;
//           box-shadow: 0 0 20px rgba(0, 0, 0, 0.1);
//         }
//       }
//     `,
//   ],
// })
// export class PageBuilderComponent implements OnInit, AfterViewInit, OnDestroy {
//   @ViewChild('grapesContainer', { static: true }) grapesContainer!: ElementRef;

//   private editor!: Editor;
//   private projectData: any = null;

//   constructor(
//     private componentLoaderService: ComponentLoaderService,
//     private componentFactoryResolver: ComponentFactoryResolver,
//     private appRef: ApplicationRef,
//     private injector: Injector
//   ) {}

//   ngOnInit() {
//     // Component initialization
//   }

//   ngAfterViewInit(): void {
//     this.initializeEditor();
//     this.registerCustomComponents();
//   }

//   ngOnDestroy() {
//     if (this.editor) {
//       this.editor.destroy();
//     }
//   }

//   // private registerCustomComponents(): void {
//   //   if (!this.editor) return;

//   //   // Register Header Component
//   //   this.editor.DomComponents.addType('app-header', {
//   //     model: {
//   //       defaults: {
//   //         tagName: 'app-header',
//   //         droppable: false,
//   //         attributes: { 'data-gjs-type': 'app-header' },
//   //         components: '<app-header></app-header>',
//   //         styles: `
//   //           .gjs-selected {
//   //             outline: 2px solid #3b97e3 !important;
//   //           }
//   //         `,
//   //       },
//   //     },
//   //     view: {
//   //       onRender() {
//   //         this.el.style.display = 'block';
//   //         this.el.style.minHeight = '60px';
//   //         this.el.style.border = '1px dashed #999';
//   //       },
//   //     },
//   //   });

//   //   // Register Hero Component
//   //   this.editor.DomComponents.addType('app-hero', {
//   //     model: {
//   //       defaults: {
//   //         tagName: 'app-hero',
//   //         droppable: false,
//   //         attributes: { 'data-gjs-type': 'app-hero' },
//   //         components: '<app-hero></app-hero>',
//   //         styles: `
//   //           .gjs-selected {
//   //             outline: 2px solid #3b97e3 !important;
//   //           }
//   //         `,
//   //       },
//   //     },
//   //     view: {
//   //       onRender() {
//   //         this.el.style.display = 'block';
//   //         this.el.style.minHeight = '300px';
//   //         this.el.style.border = '1px dashed #999';
//   //       },
//   //     },
//   //   });

//   //   // Register Feature Component
//   //   this.editor.DomComponents.addType('app-feature', {
//   //     model: {
//   //       defaults: {
//   //         tagName: 'app-feature',
//   //         droppable: false,
//   //         attributes: { 'data-gjs-type': 'app-feature' },
//   //         components: '<app-feature></app-feature>',
//   //         styles: `
//   //           .gjs-selected {
//   //             outline: 2px solid #3b97e3 !important;
//   //           }
//   //         `,
//   //       },
//   //     },
//   //     view: {
//   //       onRender() {
//   //         this.el.style.display = 'block';
//   //         this.el.style.minHeight = '200px';
//   //         this.el.style.border = '1px dashed #999';
//   //       },
//   //     },
//   //   });

//   //   // Register Footer Component
//   //   this.editor.DomComponents.addType('app-footer', {
//   //     model: {
//   //       defaults: {
//   //         tagName: 'app-footer',
//   //         droppable: false,
//   //         attributes: { 'data-gjs-type': 'app-footer' },
//   //         components: '<app-footer></app-footer>',
//   //         styles: `
//   //           .gjs-selected {
//   //             outline: 2px solid #3b97e3 !important;
//   //           }
//   //         `,
//   //       },
//   //     },
//   //     view: {
//   //       onRender() {
//   //         this.el.style.display = 'block';
//   //         this.el.style.minHeight = '200px';
//   //         this.el.style.border = '1px dashed #999';
//   //       },
//   //     },
//   //   });
//   // }
//   private registerCustomComponents(): void {
//     if (!this.editor) return;

//     // Helper function to register components
//     const registerAngularComponent = (
//       componentName: string,
//       componentType: any
//     ) => {
//       this.editor.DomComponents.addType(componentName.toLowerCase(), {
//         model: {
//           defaults: {
//             name: componentName,
//             draggable: true,
//             droppable: true,
//             highlightable: true,
//             resizable: true,
//             stylable: true,
//             traits: [],
//             components: `<div class="angular-component" data-component="${componentName}"></div>`,
//             styles: `
//               .angular-component {
//                 min-height: 60px;
//                 border: 2px dashed #ccc;
//                 padding: 10px;
//                 position: relative;
//               }
//               .angular-component::after {
//                 content: '${componentName}';
//                 position: absolute;
//                 top: 5px;
//                 left: 5px;
//                 font-size: 10px;
//                 color: #666;
//               }
//             `,
//           },
//         },
//         view: {
//           onRender({ el }: any) {
//             // This will be called when the component is rendered
//             const componentEl = el.querySelector('[data-component]');
//             if (componentEl) {
//               // Store a reference to the component instance
//               const componentRef = this[
//                 'componentLoader'
//               ].appendComponentToBody(
//                 componentType,
//                 componentEl as HTMLElement
//               );

//               // Store the component reference for cleanup
//               el['_componentRef'] = componentRef;
//             }
//           },
//           onRemove() {
//             // Clean up the component when it's removed
//             if ((this.el as any)._componentRef) {
//               this['componentLoader'].removeComponentFromBody(
//                 (this.el as any)._componentRef
//               );
//             }
//           },
//         },
//       });
//     };

//     // Register each component
//     registerAngularComponent('app-header', HeaderComponent);
//     registerAngularComponent('app-hero', HeroComponent);
//     registerAngularComponent('app-feature', FeatureComponent);
//     registerAngularComponent('app-footer', FooterComponent);
//   }
//   private initializeEditor(): void {
//     this.editor = grapesjs.init({
//       container: this.grapesContainer.nativeElement,
//       fromElement: true,
//       height: '100%',
//       width: 'auto',
//       storageManager: {
//         type: 'local',
//         autosave: true,
//         autoload: true,
//         stepsBeforeSave: 1,
//       },
//       // Block manager configuration
//       blockManager: {
//         appendTo: '.blocks-container',
//         blocks: [
//           {
//             id: 'header',
//             label: 'Header',
//             content: { type: 'app-header' },
//             category: 'Angular Components',
//             media: '<i class="fas fa-header"></i>',
//           },
//           {
//             id: 'hero',
//             label: 'Hero Section',
//             content: { type: 'app-hero' },
//             category: 'Angular Components',
//             media: '<i class="fas fa-image"></i>',
//           },
//           {
//             id: 'feature',
//             label: 'Feature',
//             content: { type: 'app-feature' },
//             category: 'Angular Components',
//             media: '<i class="fas fa-star"></i>',
//           },
//           {
//             id: 'footer',
//             label: 'Footer',
//             content: { type: 'app-footer' },
//             category: 'Angular Components',
//             media: '<i class="fas fa-window-minimize"></i>',
//           },
//           // Keep existing blocks
//         ],
//       },
//       // Plugins and their options
//       plugins: [gjsPresetWebpage, gjsBlocksBasic, gjsPluginForms],
//       pluginsOpts: {
//         'gjs-preset-webpage': {
//           modalImportTitle: 'Import Template',
//           modalImportLabel:
//             '<div style="margin-bottom: 10px; font-size: 13px;">Paste here your HTML/CSS and click Import</div>',
//           modalImportContent: (editor: Editor) =>
//             editor.getHtml() + '<style>' + editor.getCss() + '</style>',
//           filestackOpts: false,
//           blocksBasicOpts: {
//             blocks: [
//               'column1',
//               'column2',
//               'column3',
//               'column3-7',
//               'text',
//               'link',
//               'image',
//               'video',
//             ],
//             flexGrid: true,
//           },
//           formsOpts: {
//             formSelectors: ['form'],
//             formElements: ['input', 'textarea', 'select', 'button', 'label'],
//           },
//         },
//         [gjsBlocksBasic.name]: {
//           blocks: ['column1', 'column2', 'column3', 'text', 'link', 'image'],
//           flexGrid: true,
//         },
//         [gjsPluginForms.name]: {
//           blocks: [
//             'form',
//             'input',
//             'textarea',
//             'select',
//             'button',
//             'label',
//             'checkbox',
//             'radio',
//           ],
//         },
//       },

//       // Initial components
//       components: `
//         <div style="min-height: 100vh; display: flex; flex-direction: column;">
//           <app-header></app-header>
//           <app-hero></app-hero>
//           <div style="flex: 1; padding: 2rem 0;">
//             <div style="max-width: 1200px; margin: 0 auto; padding: 0 1rem;">
//               <app-feature></app-feature>
//             </div>
//           </div>
//           <app-footer></app-footer>
//         </div>
//       `,
//       // Device manager for responsive design
//       deviceManager: {
//         devices: [
//           {
//             id: 'desktop',
//             name: 'Desktop',
//             width: '',
//           },
//           {
//             id: 'tablet',
//             name: 'Tablet',
//             width: '768px',
//             widthMedia: '992px',
//           },
//           {
//             id: 'mobile',
//             name: 'Mobile',
//             width: '320px',
//             widthMedia: '768px',
//           },
//         ],
//       },

//       // Panels configuration
//       panels: {
//         defaults: [
//           {
//             id: 'layers',
//             el: '.panel__right',
//             resizable: {
//               maxDim: 350,
//               minDim: 200,
//               tc: false,
//               cl: true,
//               cr: false,
//               bc: false,
//             },
//           },
//           {
//             id: 'panel-switcher',
//             el: '.panel__switcher',
//             buttons: [
//               {
//                 id: 'show-layers',
//                 active: true,
//                 label: 'Layers',
//                 command: 'show-layers',
//                 togglable: false,
//               },
//               {
//                 id: 'show-style',
//                 active: true,
//                 label: 'Styles',
//                 command: 'show-styles',
//                 togglable: false,
//               },
//               {
//                 id: 'show-traits',
//                 active: true,
//                 label: 'Settings',
//                 command: 'show-traits',
//                 togglable: false,
//               },
//             ],
//           },
//         ],
//       },

//       // Layer manager
//       layerManager: {
//         appendTo: '.layers-container',
//       },

//       // Trait manager
//       traitManager: {
//         appendTo: '.traits-container',
//       },

//       // Style manager
//       styleManager: {
//         appendTo: '.styles-container',
//         sectors: [
//           {
//             name: 'General',
//             buildProps: [
//               'float',
//               'display',
//               'position',
//               'top',
//               'right',
//               'left',
//               'bottom',
//             ],
//             properties: [
//               {
//                 name: 'Alignment',
//                 property: 'float',
//                 type: 'radio',
//                 defaults: 'none',
//                 list: [
//                   { id: 'align-none', value: 'none', className: 'fa fa-times' },
//                   {
//                     id: 'align-left',
//                     value: 'left',
//                     className: 'fa fa-align-left',
//                   },
//                   {
//                     id: 'align-right',
//                     value: 'right',
//                     className: 'fa fa-align-right',
//                   },
//                 ],
//               },
//               { property: 'position', type: 'select' },
//             ],
//           },
//           {
//             name: 'Dimension',
//             open: false,
//             buildProps: [
//               'width',
//               'flex-width',
//               'height',
//               'max-width',
//               'min-height',
//               'margin',
//               'padding',
//             ],
//             properties: [
//               {
//                 id: 'flex-width',
//                 type: 'integer',
//                 name: 'Width',
//                 units: ['px', '%'],
//                 property: 'flex-basis',
//                 toRequire: true,
//               },
//               {
//                 property: 'margin',
//                 properties: [
//                   { name: 'Top', property: 'margin-top' },
//                   { name: 'Right', property: 'margin-right' },
//                   { name: 'Bottom', property: 'margin-bottom' },
//                   { name: 'Left', property: 'margin-left' },
//                 ],
//               },
//               {
//                 property: 'padding',
//                 properties: [
//                   { name: 'Top', property: 'padding-top' },
//                   { name: 'Right', property: 'padding-right' },
//                   { name: 'Bottom', property: 'padding-bottom' },
//                   { name: 'Left', property: 'padding-left' },
//                 ],
//               },
//             ],
//           },
//           {
//             name: 'Typography',
//             open: false,
//             buildProps: [
//               'font-family',
//               'font-size',
//               'font-weight',
//               'letter-spacing',
//               'color',
//               'line-height',
//               'text-align',
//               'text-decoration',
//               'text-shadow',
//             ],
//             properties: [
//               { name: 'Font', property: 'font-family' },
//               { name: 'Weight', property: 'font-weight' },
//               { name: 'Font color', property: 'color' },
//               {
//                 property: 'text-align',
//                 type: 'radio',
//                 defaults: 'left',
//                 list: [
//                   {
//                     id: 'left',
//                     value: 'left',
//                     name: 'Left',
//                     className: 'fa fa-align-left',
//                   },
//                   {
//                     id: 'center',
//                     value: 'center',
//                     name: 'Center',
//                     className: 'fa fa-align-center',
//                   },
//                   {
//                     id: 'right',
//                     value: 'right',
//                     name: 'Right',
//                     className: 'fa fa-align-right',
//                   },
//                   {
//                     id: 'justify',
//                     value: 'justify',
//                     name: 'Justify',
//                     className: 'fa fa-align-justify',
//                   },
//                 ],
//               },
//             ],
//           },
//           {
//             name: 'Decorations',
//             open: false,
//             buildProps: [
//               'opacity',
//               'background-color',
//               'background',
//               'border-radius',
//               'border',
//               'box-shadow',
//               'cursor',
//             ],
//             properties: [
//               {
//                 type: 'slider',
//                 property: 'opacity',
//                 defaults: 'unset',
//                 min: 0,
//                 max: 1,
//                 step: 0.01,
//               },
//               { property: 'background-color', type: 'color' },
//               {
//                 property: 'border-radius',
//                 properties: [
//                   { name: 'Top Left', property: 'border-top-left-radius' },
//                   { name: 'Top Right', property: 'border-top-right-radius' },
//                   {
//                     name: 'Bottom Right',
//                     property: 'border-bottom-right-radius',
//                   },
//                   {
//                     name: 'Bottom Left',
//                     property: 'border-bottom-left-radius',
//                   },
//                 ],
//               },
//             ],
//           },
//           {
//             name: 'Extra',
//             open: false,
//             buildProps: ['transition', 'transform', 'perspective', 'animation'],
//           },
//         ],
//       },
//       [gjsBlocksBasic.name]: {
//         blocks: ['column1', 'column2', 'column3', 'text', 'link', 'image'],
//         flexGrid: true,
//       },
//       [gjsPluginForms.name]: {
//         blocks: [
//           'form',
//           'input',
//           'textarea',
//           'select',
//           'button',
//           'label',
//           'checkbox',
//           'radio',
//         ],
//       },

//       // Canvas settings
//       canvas: {
//         styles: [
//           'https://stackpath.bootstrapcdn.com/bootstrap/4.5.2/css/bootstrap.min.css',
//         ],
//         scripts: [
//           'https://code.jquery.com/jquery-3.5.1.slim.min.js',
//           'https://stackpath.bootstrapcdn.com/bootstrap/4.5.2/js/bootstrap.min.js',
//         ],
//       },
//     });

//     try {
//       // Initialize editor components
//       this.editor.on('load', () => {
//         console.log(this.editor);
//         console.log('Editor loaded successfully');

//         // Add custom blocks after editor is fully loaded
//         this.addCustomBlocks();

//         // Add custom commands
//         this.addCustomCommands();

//         // Setup event listeners
//         this.setupEventListeners();

//         // Refresh the editor to ensure everything is properly rendered
//         this.editor.refresh();
//       });

//       // Handle any initialization errors
//       this.editor.on('error', (err: any) => {
//         console.error('Editor error:', err);
//       });
//     } catch (error) {
//       console.error('Failed to initialize editor:', error);
//       throw error;
//     }
//   }

//   private addCustomBlocks() {
//     // Add a custom hero section block
//     this.editor.BlockManager.add('hero-section', {
//       label: 'Hero Section',
//       category: 'Custom',
//       content: `
//         <section class="hero-section" style="background: linear-gradient(45deg, #667eea 0%, #764ba2 100%); padding: 100px 0; text-align: center; color: white;">
//           <div class="container">
//             <h1 style="font-size: 3rem; margin-bottom: 1rem; font-weight: bold;">Welcome to Our Site</h1>
//             <p style="font-size: 1.2rem; margin-bottom: 2rem; opacity: 0.9;">Create amazing pages with our drag and drop builder</p>
//             <button class="btn btn-primary btn-lg" style="padding: 15px 30px; font-size: 1.1rem;">Get Started</button>
//           </div>
//         </section>
//       `,
//       media: `<svg viewBox="0 0 24 24" width="24" height="24">
//         <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
//       </svg>`,
//     });

//     // Add a custom card block
//     this.editor.BlockManager.add('custom-card', {
//       label: 'Card',
//       category: 'Custom',
//       content: `
//         <div class="card" style="border-radius: 10px; box-shadow: 0 4px 6px rgba(0,0,0,0.1); overflow: hidden; margin: 20px 0;">
//           <img src="https://via.placeholder.com/300x200" class="card-img-top" alt="Card image" style="width: 100%; height: 200px; object-fit: cover;">
//           <div class="card-body" style="padding: 20px;">
//             <h5 class="card-title" style="margin-bottom: 10px; font-weight: bold;">Card Title</h5>
//             <p class="card-text" style="color: #666; margin-bottom: 15px;">Some quick example text to build on the card title and make up the bulk of the card's content.</p>
//             <a href="#" class="btn btn-primary">Read More</a>
//           </div>
//         </div>
//       `,
//       media: `<svg viewBox="0 0 24 24" width="24" height="24">
//         <rect x="3" y="3" width="18" height="18" rx="2" ry="2"/>
//         <line x1="9" y1="9" x2="15" y2="9"/>
//         <line x1="9" y1="15" x2="15" y2="15"/>
//       </svg>`,
//     });
//   }

//   private addCustomCommands() {
//     // Command to show layers
//     this.editor.Commands.add('show-layers', {
//       getRowEl(editor: any) {
//         return editor.getContainer().closest('.editor-row');
//       },
//       getLayersEl(row: any) {
//         return row.querySelector('.layers-container');
//       },

//       run(editor, sender) {
//         const lmEl = this.getLayersEl(this.getRowEl(editor));
//         if (lmEl) {
//           lmEl.style.display = '';
//         }
//       },
//       stop(editor, sender) {
//         const lmEl = this.getLayersEl(this.getRowEl(editor));
//         if (lmEl) {
//           lmEl.style.display = 'none';
//         }
//       },
//     });

//     // Command to show styles
//     this.editor.Commands.add('show-styles', {
//       getRowEl(editor: any) {
//         return editor.getContainer().closest('.editor-row');
//       },
//       getStyleEl(row: any) {
//         return row.querySelector('.styles-container');
//       },

//       run(editor, sender) {
//         const smEl = this.getStyleEl(this.getRowEl(editor));
//         if (smEl) {
//           smEl.style.display = '';
//         }
//       },
//       stop(editor, sender) {
//         const smEl = this.getStyleEl(this.getRowEl(editor));
//         if (smEl) {
//           smEl.style.display = 'none';
//         }
//       },
//     });

//     // Command to show traits
//     this.editor.Commands.add('show-traits', {
//       getRowEl(editor: any) {
//         return editor.getContainer().closest('.editor-row');
//       },
//       getTraitsEl(row: any) {
//         return row.querySelector('.traits-container');
//       },

//       run(editor, sender) {
//         const tmEl = this.getTraitsEl(this.getRowEl(editor));
//         if (tmEl) {
//           tmEl.style.display = '';
//         }
//       },
//       stop(editor, sender) {
//         const tmEl = this.getTraitsEl(this.getRowEl(editor));
//         if (tmEl) {
//           tmEl.style.display = 'none';
//         }
//       },
//     });
//   }

//   private setupEventListeners() {
//     // Listen for component selection
//     this.editor.on('component:selected', (component) => {
//       console.log('Component selected:', component.getName());
//     });

//     // Listen for style changes
//     this.editor.on('style:property:update', (property) => {
//       console.log('Style updated:', property.getName());
//     });

//     // Listen for storage events
//     this.editor.on('storage:load', (data) => {
//       console.log('Project loaded');
//     });

//     this.editor.on('storage:store', (data) => {
//       console.log('Project saved');
//     });
//   }

//   // Public methods for external access
//   public saveProject(): void {
//     const projectData = {
//       html: this.editor.getHtml(),
//       css: this.editor.getCss(),
//       components: this.editor.getComponents(),
//       style: this.editor.getStyle(),
//     };

//     localStorage.setItem('grapesjs-project', JSON.stringify(projectData));
//     console.log('Project saved to localStorage');
//     alert('Project saved successfully!');
//   }

//   public loadProject(): void {
//     const projectData = localStorage.getItem('grapesjs-project');
//     if (projectData) {
//       const data = JSON.parse(projectData);
//       this.editor.setComponents(data.html);
//       this.editor.setStyle(data.css);
//       console.log('Project loaded from localStorage');
//       alert('Project loaded successfully!');
//     } else {
//       alert('No saved project found!');
//     }
//   }

//   public exportHtml(): void {
//     const html = this.editor.getHtml();
//     const css = this.editor.getCss();
//     const fullHtml = `
// <!DOCTYPE html>
// <html>
// <head>
//   <meta charset="utf-8">
//   <meta name="viewport" content="width=device-width, initial-scale=1.0">
//   <title>Exported Page</title>
//   <link href="https://stackpath.bootstrapcdn.com/bootstrap/4.5.2/css/bootstrap.min.css" rel="stylesheet">
//   <style>${css}</style>
// </head>
// <body>
//   ${html}
//   <script src="https://code.jquery.com/jquery-3.5.1.slim.min.js"></script>
//   <script src="https://stackpath.bootstrapcdn.com/bootstrap/4.5.2/js/bootstrap.min.js"></script>
// </body>
// </html>
//     `;

//     const blob = new Blob([fullHtml], { type: 'text/html' });
//     const url = URL.createObjectURL(blob);
//     const a = document.createElement('a');
//     a.href = url;
//     a.download = 'exported-page.html';
//     document.body.appendChild(a);
//     a.click();
//     document.body.removeChild(a);
//     URL.revokeObjectURL(url);

//     console.log('HTML exported');
//   }

//   public getEditor(): Editor {
//     return this.editor;
//   }
// }
import {
  Component,
  OnInit,
  OnDestroy,
  ViewChild,
  ElementRef,
  AfterViewInit,
  CUSTOM_ELEMENTS_SCHEMA,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import grapesjs, { Editor } from 'grapesjs';
import 'grapesjs/dist/css/grapes.min.css';

// Import plugins
import gjsPresetWebpage from 'grapesjs-preset-webpage';
import gjsBlocksBasic from 'grapesjs-blocks-basic';
import gjsPluginForms from 'grapesjs-plugin-forms';

// Import our custom components
import { HeaderComponent } from '../../shared/components/header/header.component';
import { HeroComponent } from '../../shared/components/hero/hero.component';
import { FeatureComponent } from '../../shared/components/feature/feature.component';
import { FooterComponent } from '../../shared/components/footer/footer.component';
import { ComponentLoaderService } from '../../shared/services/component-loader.service';
import {
  ComponentFactoryResolver,
  ApplicationRef,
  Injector,
} from '@angular/core';

@Component({
  selector: 'app-page-builder',
  standalone: true,
  imports: [
    CommonModule,
    HeaderComponent,
    HeroComponent,
    FeatureComponent,
    FooterComponent,
  ],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  template: `
    <div class="page-builder-container">
      <!-- Top toolbar -->
      <div class="toolbar">
        <div class="toolbar-actions">
          <button (click)="saveProject()" class="btn btn-primary">Save</button>
          <button (click)="loadProject()" class="btn btn-secondary">
            Load
          </button>
          <button (click)="exportHtml()" class="btn btn-success">
            Export HTML
          </button>
        </div>
      </div>

      <!-- Main editor layout -->
      <div class="editor-row">
        <!-- Blocks panel -->
        <div class="panel__left">
          <div class="blocks-container"></div>
        </div>

        <!-- Canvas -->
        <div class="editor-canvas">
          <div #grapesContainer class="grapes-container"></div>
        </div>

        <!-- Right panels -->
        <div class="panel__right">
          <div class="panel__switcher">
            <!-- Panel switcher buttons will be added by GrapesJS -->
          </div>
          <div class="layers-container" style="display: none;"></div>
          <div class="styles-container" style="display: none;"></div>
          <div class="traits-container" style="display: none;"></div>
        </div>
      </div>
    </div>
  `,
  styles: [
    `
      .page-builder-container {
        height: 100vh;
        display: flex;
        flex-direction: column;
        background: #f8f9fa;
      }

      .toolbar {
        height: 50px;
        background: white;
        border-bottom: 1px solid #ddd;
        display: flex;
        align-items: center;
        padding: 0 20px;
      }

      .toolbar-actions {
        display: flex;
        gap: 10px;
      }

      .btn {
        padding: 8px 16px;
        border: none;
        border-radius: 4px;
        cursor: pointer;
        font-size: 14px;
      }

      .btn-primary {
        background: #007bff;
        color: white;
      }
      .btn-secondary {
        background: #6c757d;
        color: white;
      }
      .btn-success {
        background: #28a745;
        color: white;
      }

      .editor-row {
        display: flex;
        flex: 1;
        height: calc(100vh - 50px);
      }

      .panel__left {
        width: 250px;
        background: white;
        border-right: 1px solid #ddd;
        overflow-y: auto;
      }

      .blocks-container {
        padding: 10px;
      }

      .editor-canvas {
        flex: 1;
        position: relative;
      }

      .grapes-container {
        height: 100%;
        width: 100%;
      }

      .panel__right {
        width: 300px;
        background: white;
        border-left: 1px solid #ddd;
        display: flex;
        flex-direction: column;
      }

      .panel__switcher {
        height: 40px;
        border-bottom: 1px solid #ddd;
        display: flex;
      }

      .layers-container,
      .styles-container,
      .traits-container {
        flex: 1;
        overflow-y: auto;
        padding: 10px;
      }

      /* Custom GrapesJS styling */
      :host ::ng-deep {
        .gjs-cv-canvas {
          background: #f8f9fa;
        }

        .gjs-block {
          border-radius: 6px;
          transition: all 0.2s ease;
          margin: 5px;
          padding: 10px;
          border: 1px solid #ddd;
          background: white;
          cursor: pointer;
        }

        .gjs-block:hover {
          transform: translateY(-2px);
          box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
        }

        .gjs-block-label {
          font-size: 12px;
          text-align: center;
          margin-top: 5px;
        }

        .gjs-pn-panel {
          background: #ffffff;
          border: 1px solid #e9ecef;
        }

        .gjs-pn-btn {
          border-radius: 4px;
          margin: 2px;
          padding: 8px 12px;
          background: #f8f9fa;
          border: 1px solid #ddd;
          cursor: pointer;
        }

        .gjs-pn-btn.gjs-pn-active {
          background: #007bff;
          color: white;
        }

        .gjs-cv-canvas__frames {
          background: #ffffff;
          box-shadow: 0 0 20px rgba(0, 0, 0, 0.1);
        }

        .gjs-block-category {
          margin: 10px 0;
        }

        .gjs-block-category .gjs-cate-label {
          font-weight: bold;
          font-size: 14px;
          padding: 8px 5px;
          background: #f1f3f4;
          border-radius: 3px;
          margin-bottom: 5px;
        }
      }
    `,
  ],
})
export class PageBuilderComponent implements OnInit, AfterViewInit, OnDestroy {
  @ViewChild('grapesContainer', { static: true }) grapesContainer!: ElementRef;

  private editor!: Editor;
  private projectData: any = null;

  constructor(
    private componentLoaderService: ComponentLoaderService,
    private componentFactoryResolver: ComponentFactoryResolver,
    private appRef: ApplicationRef,
    private injector: Injector
  ) {}

  ngOnInit() {
    // Component initialization
  }

  ngAfterViewInit(): void {
    setTimeout(() => {
      this.initializeEditor();
    }, 100); // Small delay to ensure DOM is ready
  }

  ngOnDestroy() {
    if (this.editor) {
      this.editor.destroy();
    }
  }

  private initializeEditor(): void {
    this.editor = grapesjs.init({
      container: this.grapesContainer.nativeElement,
      fromElement: false, // Changed to false
      height: '100%',
      width: 'auto',

      // Storage configuration
      storageManager: {
        type: 'local',
        autosave: true,
        autoload: true,
        stepsBeforeSave: 1,
      },

      // Block manager configuration - FIXED
      blockManager: {
        appendTo: '.blocks-container', // This selector must match your template
      },

      // Panels configuration - FIXED
      panels: {
        defaults: [
          {
            id: 'panel-switcher',
            el: '.panel__switcher',
            buttons: [
              {
                id: 'show-layers',
                active: true,
                label: 'Layers',
                command: 'show-layers',
                togglable: false,
              },
              {
                id: 'show-style',
                active: false,
                label: 'Styles',
                command: 'show-styles',
                togglable: false,
              },
              {
                id: 'show-traits',
                active: false,
                label: 'Settings',
                command: 'show-traits',
                togglable: false,
              },
            ],
          },
        ],
      },

      // Layer manager
      layerManager: {
        appendTo: '.layers-container',
      },

      // Trait manager
      traitManager: {
        appendTo: '.traits-container',
      },

      // Style manager
      styleManager: {
        appendTo: '.styles-container',
        sectors: [
          {
            name: 'General',
            buildProps: ['display', 'position', 'float'],
            properties: [
              {
                name: 'Alignment',
                property: 'float',
                type: 'radio',
                defaults: 'none',
                list: [
                  {
                    id: 'none',
                    value: 'none',
                    name: 'None',
                    className: 'fa fa-times',
                  },
                  {
                    id: 'left',
                    value: 'left',
                    name: 'Left',
                    className: 'fa fa-align-left',
                  },
                  {
                    id: 'right',
                    value: 'right',
                    name: 'Right',
                    className: 'fa fa-align-right',
                  },
                ],
              },
            ],
          },
          {
            name: 'Dimension',
            open: false,
            buildProps: [
              'width',
              'height',
              'max-width',
              'min-height',
              'margin',
              'padding',
            ],
          },
          {
            name: 'Typography',
            open: false,
            buildProps: [
              'font-family',
              'font-size',
              'font-weight',
              'letter-spacing',
              'color',
              'line-height',
              'text-align',
            ],
          },
          {
            name: 'Decorations',
            open: false,
            buildProps: [
              'opacity',
              'background-color',
              'border-radius',
              'border',
              'box-shadow',
            ],
          },
        ],
      },

      // Device manager for responsive design
      deviceManager: {
        devices: [
          { id: 'desktop', name: 'Desktop', width: '' },
          { id: 'tablet', name: 'Tablet', width: '768px', widthMedia: '992px' },
          { id: 'mobile', name: 'Mobile', width: '320px', widthMedia: '768px' },
        ],
      },

      // Canvas settings
      canvas: {
        styles: [
          'https://stackpath.bootstrapcdn.com/bootstrap/4.5.2/css/bootstrap.min.css',
        ],
        scripts: [
          'https://code.jquery.com/jquery-3.5.1.slim.min.js',
          'https://stackpath.bootstrapcdn.com/bootstrap/4.5.2/js/bootstrap.min.js',
        ],
      },

      // Plugins
      plugins: [gjsPresetWebpage, gjsBlocksBasic, gjsPluginForms],
      pluginsOpts: {
        'gjs-preset-webpage': {
          modalImportTitle: 'Import Template',
          modalImportLabel:
            '<div style="margin-bottom: 10px; font-size: 13px;">Paste here your HTML/CSS and click Import</div>',
          modalImportContent: (editor: Editor) =>
            editor.getHtml() + '<style>' + editor.getCss() + '</style>',
          filestackOpts: false,
          blocksBasicOpts: {
            blocks: [
              'column1',
              'column2',
              'column3',
              'column3-7',
              'text',
              'link',
              'image',
              'video',
            ],
            flexGrid: true,
          },
        },
        'gjs-blocks-basic': {
          blocks: ['column1', 'column2', 'column3', 'text', 'link', 'image'],
          flexGrid: true,
        },
        'gjs-plugin-forms': {
          blocks: [
            'form',
            'input',
            'textarea',
            'select',
            'button',
            'label',
            'checkbox',
            'radio',
          ],
        },
      },

      // Initial components
      components: `
        <div style="padding: 20px;">
          <h1>Welcome to Page Builder</h1>
          <p>Drag and drop components from the left panel to build your page.</p>
        </div>
      `,
    });

    // Setup editor events
    this.editor.on('load', () => {
      console.log('Editor loaded successfully');
      this.registerCustomComponents();
      this.addCustomBlocks();
      this.addCustomCommands();
      this.setupEventListeners();

      // Show layers panel by default
      this.editor.runCommand('show-layers');
    });

    this.editor.on('error', (err: any) => {
      console.error('Editor error:', err);
    });
  }

  private registerCustomComponents(): void {
    if (!this.editor) return;

    // Register Angular components as GrapesJS components
    const components = [
      {
        name: 'app-header',
        component: HeaderComponent,
        label: 'Header',
        icon: 'fa fa-header',
      },
      {
        name: 'app-hero',
        component: HeroComponent,
        label: 'Hero Section',
        icon: 'fa fa-image',
      },
      {
        name: 'app-feature',
        component: FeatureComponent,
        label: 'Feature',
        icon: 'fa fa-star',
      },
      {
        name: 'app-footer',
        component: FooterComponent,
        label: 'Footer',
        icon: 'fa fa-window-minimize',
      },
    ];

    components.forEach(({ name, component, label, icon }) => {
      // Register the component type
      this.editor.DomComponents.addType(name, {
        model: {
          defaults: {
            tagName: 'div',
            draggable: true,
            droppable: true,
            attributes: { 'data-component': name },
            components: `<div class="angular-component-placeholder">${label} Component</div>`,
            styles: `
              .angular-component-placeholder {
                min-height: 100px;
                border: 2px dashed #ccc;
                padding: 20px;
                text-align: center;
                background: #f9f9f9;
                color: #666;
                font-family: Arial, sans-serif;
              }
            `,
          },
        },
        view: {
          onRender() {
            // This is where you would integrate with your ComponentLoaderService
            // For now, we'll just show a placeholder
            const el = this.el;
            el.innerHTML = `<div class="angular-component-placeholder">${label} Component</div>`;
          },
        },
      });

      // Add the block
      this.editor.BlockManager.add(name, {
        label: label,
        content: { type: name },
        category: 'Angular Components',
        media: `<i class="${icon}" style="font-size: 32px;"></i>`,
      });
    });
  }

  private addCustomBlocks() {
    // Add built-in HTML blocks
    this.editor.BlockManager.add('hero-section', {
      label: 'Hero Section',
      category: 'Sections',
      content: `
        <section style="background: linear-gradient(45deg, #667eea 0%, #764ba2 100%); padding: 100px 20px; text-align: center; color: white;">
          <div style="max-width: 800px; margin: 0 auto;">
            <h1 style="font-size: 3rem; margin-bottom: 1rem; font-weight: bold;">Welcome to Our Site</h1>
            <p style="font-size: 1.2rem; margin-bottom: 2rem; opacity: 0.9;">Create amazing pages with our drag and drop builder</p>
            <button style="padding: 15px 30px; font-size: 1.1rem; background: white; color: #667eea; border: none; border-radius: 5px; cursor: pointer;">Get Started</button>
          </div>
        </section>
      `,
      media: '<i class="fa fa-star" style="font-size: 32px;"></i>',
    });

    this.editor.BlockManager.add('custom-card', {
      label: 'Card',
      category: 'Components',
      content: `
        <div style="border-radius: 10px; box-shadow: 0 4px 6px rgba(0,0,0,0.1); overflow: hidden; margin: 20px 0; background: white;">
          <img src="https://via.placeholder.com/300x200" style="width: 100%; height: 200px; object-fit: cover;" alt="Card image">
          <div style="padding: 20px;">
            <h5 style="margin-bottom: 10px; font-weight: bold;">Card Title</h5>
            <p style="color: #666; margin-bottom: 15px;">Some quick example text to build on the card title and make up the bulk of the card's content.</p>
            <a href="#" style="background: #007bff; color: white; padding: 10px 20px; text-decoration: none; border-radius: 5px;">Read More</a>
          </div>
        </div>
      `,
      media: '<i class="fa fa-credit-card" style="font-size: 32px;"></i>',
    });
  }

  private addCustomCommands() {
    this.editor.Commands.add('show-layers', {
      run: (editor) => {
        this.showPanel('.layers-container');
        this.hidePanel('.styles-container');
        this.hidePanel('.traits-container');
      },
    });

    this.editor.Commands.add('show-styles', {
      run: (editor) => {
        this.hidePanel('.layers-container');
        this.showPanel('.styles-container');
        this.hidePanel('.traits-container');
      },
    });

    this.editor.Commands.add('show-traits', {
      run: (editor) => {
        this.hidePanel('.layers-container');
        this.hidePanel('.styles-container');
        this.showPanel('.traits-container');
      },
    });
  }

  private showPanel(selector: string) {
    const panel = document.querySelector(selector) as HTMLElement;
    if (panel) {
      panel.style.display = 'block';
    }
  }

  private hidePanel(selector: string) {
    const panel = document.querySelector(selector) as HTMLElement;
    if (panel) {
      panel.style.display = 'none';
    }
  }

  private setupEventListeners() {
    this.editor.on('component:selected', (component) => {
      console.log('Component selected:', component.getName());
    });

    this.editor.on('style:property:update', (property) => {
      console.log('Style updated:', property.getName());
    });

    this.editor.on('storage:load', () => {
      console.log('Project loaded');
    });

    this.editor.on('storage:store', () => {
      console.log('Project saved');
    });
  }

  // Public methods
  public saveProject(): void {
    const projectData = {
      html: this.editor.getHtml(),
      css: this.editor.getCss(),
      components: this.editor.getComponents(),
      style: this.editor.getStyle(),
    };

    localStorage.setItem('grapesjs-project', JSON.stringify(projectData));
    console.log('Project saved to localStorage');
    alert('Project saved successfully!');
  }

  public loadProject(): void {
    const projectData = localStorage.getItem('grapesjs-project');
    if (projectData) {
      const data = JSON.parse(projectData);
      this.editor.setComponents(data.html);
      this.editor.setStyle(data.css);
      console.log('Project loaded from localStorage');
      alert('Project loaded successfully!');
    } else {
      alert('No saved project found!');
    }
  }

  public exportHtml(): void {
    const html = this.editor.getHtml();
    const css = this.editor.getCss();
    const fullHtml = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Exported Page</title>
  <link href="https://stackpath.bootstrapcdn.com/bootstrap/4.5.2/css/bootstrap.min.css" rel="stylesheet">
  <style>${css}</style>
</head>
<body>
  ${html}
  <script src="https://code.jquery.com/jquery-3.5.1.slim.min.js"></script>
  <script src="https://stackpath.bootstrapcdn.com/bootstrap/4.5.2/js/bootstrap.min.js"></script>
</body>
</html>
    `;

    const blob = new Blob([fullHtml], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'exported-page.html';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);

    console.log('HTML exported');
  }

  public getEditor(): Editor {
    return this.editor;
  }
}
