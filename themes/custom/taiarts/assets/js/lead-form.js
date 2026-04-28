document.addEventListener("DOMContentLoaded", () => {

  const formConfig = {
    "904d4473-5e45-4d3e-99b4-e866d985127a": { 
      selector: 'select[name*="commercial_list"]', 
      value: "bfa96be4-7df3-4a30-862b-2ce54eaba04a" 
    },
   
    "a878ea91-48ea-4953-8fa8-973cfe24ca9f": { 
      selector: 'select[name*="event"]', 
      value: "701SZ00000uMAWoYAO", 
      hideOptions: ["701SZ00000uKqzvYAC", "701SZ00000uLYT8YAO"]
    }
  };

  const formIdInput = document.querySelector('input[name="lf_af_id"]');
  
  if (formIdInput && formConfig[formIdInput.value]) {

    const config = formConfig[formIdInput.value];
    const selectElement = document.querySelector(config.selector);
    
    if (selectElement) {
     
      if (config.value) {
        selectElement.value = config.value;
        selectElement.dispatchEvent(new Event('change', { bubbles: true }));
      }

      if (config.hideOptions) {
        config.hideOptions.forEach(optionValue => {
        
          const optionToHide = selectElement.querySelector(`option[value="${optionValue}"]`);
          if (optionToHide) {
            optionToHide.style.display = "none"; 
          }
        });
      }
    }
  }
});