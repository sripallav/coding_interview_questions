public class RemoveDuplicatesSorted {

    public static void main(String[] args){

        int[] arr = {10, 10, 20, 20, 30, 30, 40};

        for(int i=0;i<arr.length;i++){

                if(i == arr.length-1 || arr[i] != arr[i+1] ){

                    System.out.print(arr[i] + " ");
            }
        }


    }
    
}
