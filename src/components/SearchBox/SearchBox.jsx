import css from './SearchBox.module.css'
import { useId } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { changeFilter, selectNameFilter } from '../../redux/filtersSlice'

export default function SearchBox() {
    const id = useId()
    const dispatch = useDispatch()
    const filter = useSelector(selectNameFilter)

    const handleChange = (e) => {
        dispatch(changeFilter(e.target.value))
    }

    return (
        <div className={css.container}>
            <label className={css.label} htmlFor={id}>Find contacts by name
                <input className={css.input} type="text" name="search" id={id} value={filter} onChange={handleChange} />
            </label>
        </div>
    )
}