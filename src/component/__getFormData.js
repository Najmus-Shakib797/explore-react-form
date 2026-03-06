/**
 * system of getting Data form Form
 *1.  e.target.[name of the field].value
 2.use form action and formData in the  action handler.   formData.get('name of the input field')
 3. controlled component.one per each filed. useState on change of the field. useful to dynamically handle error
 3. handle all controlled field on one state object
 const [formData , setFormData]=useState({
 name : '',
 password : ''
 })
 4. uncontrolled using useRef();
*/
