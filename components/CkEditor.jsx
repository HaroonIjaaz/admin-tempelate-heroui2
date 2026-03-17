import ClassicEditor from '@ckeditor/ckeditor5-build-classic';
import { CKEditor } from '@ckeditor/ckeditor5-react';
import React from 'react';

const CKEditorComponent = ({ setckData, ckData, isDarkMode }) => {
  const MyUploadAdapter = (loader) => {
    return {
      upload() {
        return new Promise((resolve, reject) => {
          const file = loader.file;
          if (!file) return reject('No file provided');

          const reader = new FileReader();
          reader.onloadend = () => resolve({ default: reader.result });
          reader.onerror = (error) => reject(error);
          reader.readAsDataURL(file);
        });
      },
      abort() {
        console.log('Upload aborted');
      },
    };
  };

  return (
    <div className={`${isDarkMode ? 'ck-dark-mode' : ''}`}>
      <CKEditor
        editor={ClassicEditor}
        data={ckData}
        config={{
          toolbar: {
            items: [
              'heading',
              'bold',
              'italic',
              'underline',
              'link',
              'bulletedList',
              'numberedList',
              'blockQuote',
              'undo',
              'redo',
              'fontSize',
              'fontColor',
              'alignment',
            ],
          },
          language: 'en',
          image: {
            toolbar: ['imageTextAlternative', 'imageStyle:full', 'imageStyle:side'],
            styles: [
              'full',
              'side',
              {
                name: 'small',
                title: 'Small image',
                icon: 'small',
                className: 'image-small',
              },
            ],
          },
          mediaEmbed: {
            previewsInData: true,
          },
          licenseKey: '',
        }}
        onReady={(editor) => {
          editor.plugins.get('FileRepository').createUploadAdapter = (loader) =>
            MyUploadAdapter(loader);
          if (isDarkMode) {
            const editableElement = editor.ui.getEditableElement();
            if (editableElement) {
              editableElement.parentElement.classList.add('ck-dark');
            }
          }
        }}
        onChange={(event, editor) => {
          const ckEditorContent = editor.getData();
          const tempDiv = document.createElement('div');
          tempDiv.innerHTML = ckEditorContent;
          tempDiv.className = 'mt-20';
          const imgElements = tempDiv.querySelectorAll('img');
          imgElements.forEach((img) => {
            img.setAttribute(
              'style',
              'width: 100%; height: 250px; object-fit: cover; background: #ccc;'
            );
          });
          setckData(tempDiv.innerHTML);
        }}
      />
    </div>
  );
};

export default CKEditorComponent;
