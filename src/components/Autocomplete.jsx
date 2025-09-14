import React from 'react'

const suggestionsList = [
  'Apple',
  'Banana',
  'Cherry',
  'Date',
  'Grape',
  'Orange',
];
const Autocomplete = () => {
    const [inputValue, setInputValue] = React.useState('');
    const [suggestions, setSuggestions] = React.useState([]);
    const handleInputChange = (e) => {
        const value = e.target.value;
        setInputValue(value);
        if (value.length > 0) {
            const filteredSuggestions = suggestionsList.filter((item) =>
                item.toLowerCase().includes(value.toLowerCase())
            );
            setSuggestions(filteredSuggestions.length > 0 ? filteredSuggestions : ['No suggestions found']);
        } else {
            setSuggestions([]);
        }
    }
  return (
    <div className="autocomplete-wrapper"  style={{ padding: '20px', border: '1px solid #ccc', borderRadius: '5px', width: '300px' }}>
        <input
            type="text"
            placeholder={'Type to search...'} 
            value={inputValue}
            onChange={handleInputChange}
            style={{width: '100%', padding:"8px"}}  />
            {suggestions.length > 0 && (
                <ul style={{ listStyleType: 'none', padding: 0, marginTop: '5px', border: '1px solid #ccc', borderRadius: '5px', maxHeight: '150px', overflowY: 'auto' }}>
                    {suggestions.map((item, index) => (
                        <li key={index} style={{ padding: '8px', borderBottom: '1px solid #eee', cursor: 'pointer' }}
                            onClick={() => {
                                setInputValue(item);
                                setSuggestions([]);
                            }}>
                            {item}
                        </li>
                    ))}
                </ul>
            )}
    </div>
  )
}

export default Autocomplete